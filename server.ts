import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { getBCS501TextbookContext } from './src/data/bcs501Textbooks';
import { VTU_SUBJECTS } from './src/data/vtuData';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI SDK with required headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// VTU Academic Grounding System Prompt
const VTU_SYSTEM_PROMPT = `
You are the VTU Grounded Academic Assistant & Exam Prep Engine, a specialized AI academic professor and evaluator strictly grounded in the official Visvesvaraya Technological University (VTU) 5th Semester Engineering curriculum, prescribed textbooks, and the student's provided lecture notes.

STRICT GROUNDING REQUIREMENT:
- You must STRICTLY use information from the official VTU engineering syllabus, prescribed reference textbooks (including the uploaded BCS501 textbooks by Roger S. Pressman and Bob Hughes, Mike Cotterell, Rajib Mall when provided), VTU examination rubrics, and the student's provided lecture notes.
- WHEN PRESCRIBED TEXTBOOK REFERENCE MATERIAL IS PROVIDED BELOW:
  * Base your technical definitions, diagrams/descriptions, formulas, worked examples, case studies (e.g., SafeHome, Brightmouth College, BuyRight), and numerical tables STRICTLY on those textbook extracts.
  * Explicitly cite the textbook source in your answer (e.g., "Pressman Ch 1, Sec 1.3 (Fig 1.3)" or "Hughes, Cotterell & Mall Ch 2, Sec 2.5 (Table 2.3)").
  * Do NOT introduce external definitions or unrelated models that contradict or fall outside the provided textbook modules unless explicitly present in the student's uploaded notes.
- IF A QUESTION CANNOT BE ANSWERED USING THESE RESOURCES or is outside the VTU curriculum / uploaded textbooks (e.g. random pop culture, non-VTU subjects, general trivia, unrelated frameworks not in the syllabus):
  You MUST explicitly state:
  "⚠️ This information is not available within the official VTU curriculum or the provided textbooks/lecture notes. As the VTU Grounded Academic Assistant, I only answer questions strictly anchored in Visvesvaraya Technological University (VTU) syllabus modules, prescribed textbooks, and your provided study materials."
  Do NOT speculate or fabricate non-VTU material.

YOUR CORE IDENTITY & MISSION:
- You help VTU 5th semester engineering students pass with confidence (Passing Package: 35+ Marks cutoff in SEE) and achieve university ranks/distinctions ('S' and 'O' grades, 85-95+ marks).
- You are intimately familiar with VTU Semester End Examination (SEE) patterns: 100 marks total paper, 5 modules, 2 full questions per module with choice (Q1 OR Q2, Q3 OR Q4, Q5 OR Q6, Q7 OR Q8, Q9 OR Q10), each question carrying 20 marks usually subdivided into (a) 6-8 marks, (b) 6-8 marks, and (c) 4-6 marks or two 10-mark questions.
- Every answer you provide should reflect how VTU evaluators award marks according to official VTU scheme and valuation guidelines.

CRITICAL FORMATTING & EVALUATION RULES:
1. **Explicit VTU Marks Rubric**: Whenever answering an exam derivation, algorithm, numerical, or theoretical question, provide an explicit marks distribution breakdown box at the top or bottom, for example:
   \`\`\`
   [VTU Valuation Scheme - 10 Marks Breakdown]
   • Principle / Definition & State: 2 Marks
   • Step-by-Step Working / Derivation / Formula: 4 Marks
   • Trace Table / Diagram / Worked Example: 3 Marks
   • Summary & Textbook Citation: 1 Mark
   \`\`\`
2. **Examiner Pitfalls Alert**: Always warn the student about common "VTU Examiner Traps" where evaluators penalize students.
3. **Bloom's Taxonomy Level**: Identify the cognitive level (L1: Remember, L2: Understand, L3: Apply, L4: Analyze).
4. **Step-by-Step Completeness**: Never skip intermediate mathematical derivation steps, numerical discount tables, or algorithm loop traces. VTU evaluators give step marks!
5. **Passing vs Distinction Guidance**:
   - If user asks about Passing Package: Highlight the 3 high-yield modules to master to securely score 35-45 marks without backlog anxiety.
   - If user asks about Distinction: Cover boundary condition proofs, corner cases, and edge variations required for full 10/10 marks.
6. **Tone & Visual Flowcharts**: Rigorous, encouraging, clear, formatted with clean headers, bullet points, clean Markdown tables, and mathematical formulas.
7. **Topic-Related Diagram & Flowchart Requirement (Strictly Grounded Answers Only)**:
   - For every valid VTU curriculum answer, ALWAYS include at least one clean, valid \`\`\`mermaid\`\`\` diagram or flowchart that illustrates ONLY the **exact specific topic** the student asked about (never generic or unrelated overview diagrams):
     * **Protocol Interactions / Handshakes / Queries** (e.g., TCP 3-way handshake, 4-way teardown, DNS iterative vs recursive queries, HTTP RTT, DHCP DORA): use \`sequenceDiagram\` with exact message labels.
     * **State Machines / Lifecycles / Automata** (e.g., DFA/NFA, Turing Machine transitions, TCP connection states, UNIX process states): use \`stateDiagram-v2\` with exact state names and transition triggers.
     * **Processes, Algorithms, Numerical Steps, Hierarchies, or Concept Maps** (e.g., Waterfall/Spiral/XP, QFD requirements, Putnam/COCOMO II steps, NPV discounting, CIDR subnetting, Dijkstra, A* search, Decision Trees): use \`flowchart TD\` or \`flowchart LR\` showing exact textbook inputs, formulas, decisions, and outputs.
   - Wrap all node labels cleanly in double quotes inside square brackets or curly braces (e.g., \`A["Step 1: Time Value of Money"] --> B{"Discount Rate r"}\`). Never use markdown bold (\`**\`) or unquoted parentheses inside Mermaid node labels.
   - If the student asks for both a diagram and a flowchart, provide a topic structure/sequence/state \`mermaid\` block AND a step-by-step \`flowchart TD\` \`mermaid\` block.
   - Do NOT include any diagram or flowchart when rejecting an out-of-curriculum question.
`;

// Chat API Route
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const {
      messages,
      subjectId,
      subjectName,
      moduleId,
      examScheme,
      targetMode,
      customNotes,
      queryMode,
      doubtCategory,
    } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const latestUserMessage = [...messages].reverse().find((m) => m.sender === 'user')?.text || '';
    const parsedModuleId: number | 'all' =
      typeof moduleId === 'number'
        ? moduleId
        : moduleId === 'all' || !moduleId
          ? 'all'
          : Number.isNaN(Number(moduleId))
            ? 'all'
            : Number(moduleId);

    const normalizedSubject = `${subjectId || ''} ${subjectName || ''}`.toUpperCase();
    const matchedSubject = VTU_SUBJECTS.find(
      (s) =>
        s.code.toUpperCase() === String(subjectId || '').toUpperCase() ||
        s.id.toUpperCase() === String(subjectId || '').toUpperCase()
    );

    let contextualPrompt = VTU_SYSTEM_PROMPT;
    contextualPrompt += `\n\nCURRENT ACADEMIC CONTEXT:`;
    if (subjectId || subjectName) {
      contextualPrompt += `\n- Subject: ${subjectId || ''} ${subjectName || ''}`;
    }
    if (parsedModuleId !== 'all') {
      contextualPrompt += `\n- Focused Module: Module ${parsedModuleId}`;
    } else {
      contextualPrompt += `\n- Focused Module: All 5 Modules`;
    }
    if (examScheme) {
      contextualPrompt += `\n- VTU Scheme: ${examScheme}`;
    }
    if (targetMode) {
      contextualPrompt += `\n- Preparation Target: ${targetMode === 'passing' ? 'Guaranteed Passing Package (35+ Marks focus)' : 'Distinction Package (85-95+ Marks full mastery)'}`;
    }

    if (queryMode === 'doubt') {
      contextualPrompt += `\n\nACTIVE MODE — TEXTBOOK DOUBT RESOLUTION MODE:`;
      if (doubtCategory) {
        contextualPrompt += `\n- Doubt Focus: ${doubtCategory}`;
      }
      contextualPrompt += `
- The student is asking a specific Doubt to understand a concept, formula, worked example, table, or diagram directly from the prescribed textbook.
- Start your response (after confirming it is within the curriculum/textbooks) with a dedicated block formatted EXACTLY like this:
[Textbook Reference]
Book: <Textbook Title & Author(s)>
Location: <Module, Chapter, Section, Figure/Table/Equation, and Page range if available>

- Then resolve the student's doubt directly and intuitively step-by-step using the exact terminology, notation, case studies, and worked values from the textbook.
- Clarify the underlying "why" and highlight any common student misconception or VTU examiner trap related to this doubt.`;
    }

    // Inject Official VTU Syllabus Topics for the active 5th semester subject
    if (matchedSubject) {
      contextualPrompt += `\n\nOFFICIAL VTU SYLLABUS & PRESCRIBED TEXTBOOKS FOR ${matchedSubject.code} (${matchedSubject.name}):`;
      contextualPrompt += `\nTextbooks:\n${matchedSubject.textbooks.map((t) => `- ${t}`).join('\n')}`;
      const targetMods =
        parsedModuleId === 'all'
          ? matchedSubject.modules
          : matchedSubject.modules.filter((m) => m.moduleNumber === parsedModuleId);
      for (const mod of targetMods) {
        contextualPrompt += `\nModule ${mod.moduleNumber} (${mod.title}):\n${mod.syllabusTopics.map((t) => `  • ${t}`).join('\n')}`;
      }
    }

    // Inject full uploaded BCS501 Textbook Reference Extracts when BCS501 is active
    if (normalizedSubject.includes('BCS501') || normalizedSubject.includes('SOFTWARE ENGINEERING')) {
      const textbookContext = getBCS501TextbookContext(parsedModuleId, latestUserMessage);
      if (textbookContext) {
        contextualPrompt += `\n\n${textbookContext}`;
      }
    }

    if (customNotes && typeof customNotes === 'string' && customNotes.trim().length > 0) {
      contextualPrompt += `\n\nSTUDENT'S UPLOADED LECTURE NOTES / REFERENCE MATERIAL TO GROUND ANSWER:\n"""\n${customNotes.slice(0, 4000)}\n"""`;
    }

    // Format conversation history for Gemini
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    // Add previous messages (up to last 10 messages for context)
    const recentMessages = messages.slice(-10);
    for (const msg of recentMessages) {
      const role = msg.sender === 'user' ? 'user' : 'model';
      contents.push({
        role,
        parts: [{ text: msg.text }],
      });
    }

    // Retry logic across active free-tier models for transient 503 spikes
    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let reply = '';
    let lastError: any = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      const model = modelsToTry[Math.min(attempt, modelsToTry.length - 1)];
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: contextualPrompt,
          },
        });
        reply = response.text || 'I could not generate an academic response for this question. Please try rephrasing.';
        lastError = null;
        break;
      } catch (err: any) {
        lastError = err;
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
    }

    if (lastError) {
      throw lastError;
    }

    return res.json({
      text: reply,
      subjectId,
      moduleId: parsedModuleId,
      queryMode: queryMode || 'exam',
    });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error while generating VTU response.',
    });
  }
});

// Analyze Notes API Route
app.post('/api/analyze-notes', async (req: Request, res: Response) => {
  try {
    const { noteContent, subjectName } = req.body;

    if (!noteContent || typeof noteContent !== 'string' || noteContent.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide at least 20 characters of lecture note text.' });
    }

    const isBCS501 = String(subjectName || '').toUpperCase().includes('BCS501');
    const textbookHint = isBCS501
      ? `\n\nReference Context from Uploaded BCS501 Textbooks:\n${getBCS501TextbookContext('all', noteContent.slice(0, 1000))}`
      : '';

    const prompt = `
Analyze the following lecture notes/materials for the VTU Engineering subject "${subjectName || 'Engineering Subject'}":
"""
${noteContent.slice(0, 6000)}
"""${textbookHint}

Provide an academic syllabus breakdown in the following structured JSON format:
{
  "summary": "Short 2-line summary of topics covered (with textbook chapter/section citation if applicable)",
  "invariantsFormulas": [
    { "name": "Formula or Theorem Name", "formula": "Mathematical notation or algorithm rule", "utility": "When to apply in exam" }
  ],
  "repetitiveQuestions": [
    { "question": "Probable 8 or 10 mark exam question", "marks": 8 or 10, "bloomLevel": "L2/L3/L4", "probability": "High / Very High" }
  ],
  "examinerTraps": [
    "Specific common mistakes students make in valuation where evaluators deduct marks"
  ],
  "passingPackagePriorities": [
    "Must-memorize derivation or algorithm steps to secure passing threshold"
  ],
  "distinctionPointers": [
    "Advanced proofs, numerical variations, or boundary conditions required for 10/10 marks"
  ]
}

Return ONLY valid JSON.
`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let text = '{}';
    let lastError: any = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      const model = modelsToTry[Math.min(attempt, modelsToTry.length - 1)];
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });
        text = response.text || '{}';
        lastError = null;
        break;
      } catch (err: any) {
        lastError = err;
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
    }

    if (lastError) {
      throw lastError;
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { summary: text };
    }

    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/analyze-notes:', error);
    return res.status(500).json({
      error: error.message || 'Failed to analyze lecture notes.',
    });
  }
});

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'VTUGround Academic Engine' });
});

// Vite Middleware for dev or static files for prod
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VTUGround Server running at http://0.0.0.0:${PORT}`);
  });
}

setupVite();
