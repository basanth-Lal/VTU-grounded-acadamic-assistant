import bcs501SdlcImg from '../assets/images/bcs501_sdlc_architecture_1795683143937.jpg';
import bcs501ProjectImg from '../assets/images/bcs501_project_estimation_1795683145950.jpg';
import bcs502NetworkImg from '../assets/images/bcs502_network_layers_1795683145661.jpg';
import bcs503AutomataImg from '../assets/images/bcs503_automata_state_1795683145412.jpg';
import bcs504AiMlImg from '../assets/images/bcs504_ai_ml_pipeline_1795683147005.jpg';

export interface ConceptVisual {
  id: string;
  src: string;
  title: string;
  caption: string;
  subjectCode: string;
  reference: string;
  samplePrompt: string;
}

export const ALL_CONCEPT_VISUALS: ConceptVisual[] = [
  {
    id: 'bcs501-sdlc',
    src: bcs501SdlcImg,
    title: 'Software Process Models: Waterfall, Iterative & Spiral',
    caption:
      'Prescriptive Waterfall phases, Incremental releases, and Boehm’s risk-driven Spiral quadrants.',
    subjectCode: 'BCS501',
    reference: 'Pressman 7th Ed. · Ch 2 (Module 1)',
    samplePrompt:
      'Compare Waterfall, Incremental, and Boehm’s Spiral Model with a clear flowchart and textbook citations (Pressman Ch 2).',
  },
  {
    id: 'bcs501-pm',
    src: bcs501ProjectImg,
    title: 'Gantt Scheduling, PERT Critical Path & NPV Cash Flow',
    caption:
      'Gantt task timeline, PERT/CPM critical path network slack nodes, and discounted NPV cash-flow timeline.',
    subjectCode: 'BCS501',
    reference: 'Hughes, Cotterell & Mall · Ch 2 & 13 (Modules 4–5)',
    samplePrompt:
      'Explain NPV cash-flow evaluation and PERT critical path scheduling with a step-by-step flowchart and Hughes Table 2.3 example.',
  },
  {
    id: 'bcs502-net',
    src: bcs502NetworkImg,
    title: 'OSI 7-Layer Stack & Packet Routing Architecture',
    caption:
      'OSI layered protocol stack, packet encapsulation flow, and isometric router switching across subnets.',
    subjectCode: 'BCS502',
    reference: 'Kurose & Ross · Ch 1 & 4 (Modules 1 & 4)',
    samplePrompt:
      'Explain the OSI 7-layer architecture and TCP/IP packet flow with a step-by-step flowchart and layer responsibilities.',
  },
  {
    id: 'bcs503-toc',
    src: bcs503AutomataImg,
    title: 'Finite Automata (NFA), Syntax Parse Tree & Turing Machine',
    caption:
      'NFA state transition graph, Context-Free Grammar parse tree, and Turing Machine tape configuration.',
    subjectCode: 'BCS503',
    reference: 'Hopcroft, Motwani & Ullman · Modules 1, 3 & 5',
    samplePrompt:
      'Explain how Finite Automata, Context-Free Grammars, and Turing Machines relate with a state transition flowchart.',
  },
  {
    id: 'bcs504-aiml',
    src: bcs504AiMlImg,
    title: 'Heuristic A* Search, Decision Trees & Neural Networks',
    caption:
      'A* f(n)=g(n)+h(n) heuristic search tree, ID3 Decision Tree splits, and Neural Network layers.',
    subjectCode: 'BCS504',
    reference: 'Russell & Norvig / Tom Mitchell · Modules 1–5',
    samplePrompt:
      'Explain A* heuristic search and Decision Tree learning with a clear step-by-step flowchart and evaluation formulas.',
  },
];

/**
 * Strictly returns a concept diagram image ONLY when the specific topic of the
 * student's question directly matches what is illustrated in that diagram.
 * Never falls back to unrelated subject-wide images — topic-specific Mermaid
 * diagrams and flowcharts handle all other topics cleanly.
 */
export function getRelevantConceptVisual(
  _subjectId?: string,
  _moduleId?: number | 'all',
  assistantText?: string,
  userPrompt?: string
): ConceptVisual | null {
  if (!assistantText) return null;

  const lowerReply = assistantText.toLowerCase();
  const lowerPrompt = (userPrompt || '').toLowerCase();

  // Never attach diagrams to out-of-curriculum rejections or errors
  if (
    lowerReply.includes('not available within the official vtu curriculum') ||
    lowerReply.includes('vtu grounding error') ||
    lowerReply.includes('outside the scope')
  ) {
    return null;
  }

  // Evaluate primarily against the user's actual asked topic (or reply heading if no userPrompt)
  const focusText = lowerPrompt || lowerReply.slice(0, 450);

  // 1. Waterfall / Iterative / Incremental / Spiral process models
  if (
    /\b(waterfall|spiral model|boehm|iterative model|incremental model|process model comparison|prescriptive process)\b/.test(
      focusText
    )
  ) {
    return ALL_CONCEPT_VISUALS[0];
  }

  // 2. Gantt / PERT / Critical Path / NPV financial timeline
  if (
    /\b(gantt|pert|critical path|cpm|npv|net present value|discount factor|discounted cash)\b/.test(
      focusText
    )
  ) {
    return ALL_CONCEPT_VISUALS[1];
  }

  // 3. OSI 7-layer stack & router/subnet packet switching
  if (
    /\b(osi|7-layer|seven[- ]layer|encapsulation|protocol stack|packet switching|router architecture)\b/.test(
      focusText
    )
  ) {
    return ALL_CONCEPT_VISUALS[2];
  }

  // 4. Finite automata, parse trees, Turing machine
  if (
    /\b(dfa|nfa|finite automat|parse tree|syntax tree|derivation tree|turing machine)\b/.test(
      focusText
    )
  ) {
    return ALL_CONCEPT_VISUALS[3];
  }

  // 5. A* heuristic search, Decision Trees, Neural Networks
  if (
    /\b(a\*|a-star|heuristic search|decision tree|id3|neural network|backpropagation|perceptron)\b/.test(
      focusText
    )
  ) {
    return ALL_CONCEPT_VISUALS[4];
  }

  // No broad fallback — let the answer's topic-exact Mermaid diagram/flowchart represent this topic
  return null;
}
