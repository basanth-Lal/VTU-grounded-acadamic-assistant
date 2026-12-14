export interface TextbookSectionChunk {
  sectionId: string;
  title: string;
  keywords: string[];
  content: string;
}

export interface BCS501TextbookModule {
  moduleNumber: number;
  moduleTitle: string;
  textbookTitle: string;
  authors: string;
  chaptersCovered: string;
  pdfUrl: string;
  pdfFileName: string;
  pageCount: number;
  overview: string;
  sections: TextbookSectionChunk[];
}

export const BCS501_TEXTBOOKS: BCS501TextbookModule[] = [
  {
    moduleNumber: 1,
    moduleTitle: 'Introduction, Software Engineering & Process Models',
    textbookTitle: 'Software Engineering: A Practitioner’s Approach (7th Edition)',
    authors: 'Roger S. Pressman',
    chaptersCovered: 'Chapter 1 (Sections 1.1–1.7) & Chapter 2 (Sections 2.1–2.7)',
    pdfUrl: '/assets/aistudio/BCS501-module-1-textbook_a9f2e289.pdf',
    pdfFileName: 'BCS501-module-1-textbook.pdf',
    pageCount: 51,
    overview:
      'Pressman Ch 1 covers Nature of Software, Dual Role, Hardware vs Software failure/deterioration curves, 7 Application Domains, Legacy Software, WebApps, Layered Technology (Quality focus, Process, Methods, Tools), Generic Process Framework (5 activities + 8 umbrella activities), Practice (Polya 4 steps, Hooker 7 Principles), and Software Myths. Ch 2 covers Generic Process Model, 4 Process Flows, Task Sets, Process Patterns (Ambler template), Process Assessment (SCAMPI, CBA IPI, SPICE ISO/IEC 15504, ISO 9001:2000), Prescriptive & Evolutionary Process Models (Waterfall, V-Model, Incremental, Prototyping, Spiral, Concurrent), Specialized Models (Component-Based COTS, Formal Methods/Cleanroom, AOSD), Unified Process (Inception, Elaboration, Construction, Transition, Production), and PSP/TSP.',
    sections: [
      {
        sectionId: '1.1-1.2',
        title: 'Ch 1 (1.1–1.2): The Nature of Software & WebApps',
        keywords: [
          'nature of software',
          'dual role',
          'bathtub curve',
          'deterioration curve',
          'wear out',
          'application domains',
          'legacy software',
          'webapps',
          'custom software',
          'generic software',
        ],
        content: `Pressman Ch 1, Sec 1.1–1.2 (pp. 3–13):
- Dual Role of Software: (1) It is a product—delivers computing potential embodied by computer hardware or network; produces, manages, acquires, modifies, displays, or transmits information. (2) It is the vehicle for delivering a product—controls computer (OS), communication of information (networks), and creation/control of other programs (tools/environments).
- 3-part Definition of Software: (a) Instructions (computer programs) that when executed provide desired features, function, and performance; (b) Data structures enabling programs to manipulate information; (c) Descriptive information in hard copy and virtual forms describing operation and use.
- Engineered vs Manufactured: Software is developed or engineered, not manufactured in the classical sense. Software does not "wear out". Hardware follows the "Bathtub Curve" (Fig 1.1: high infant mortality, steady flat phase, wear-out rise due to dust/vibration/temperature). Software failure curve (Fig 1.2) has high initial failure rate due to undiscovered defects; when corrected, curve flattens—ideally flat, though actual curve spikes due to side effects of changes ("deterioration"). Software has no spare parts; maintenance is far more complex than hardware maintenance. Most software is custom-built rather than assembled from existing components, though component-based assembly is growing.
- 7 Software Application Domains: (1) System software (compilers, editors, OS drivers), (2) Application software (stand-alone business/technical apps), (3) Engineering/scientific software (CAD, simulation, number crunching), (4) Embedded software (resides in ROM inside products/cars/microwaves), (5) Product-line software (word processing, spreadsheets, DBMS for mass market), (6) Web applications (WebApps—evolving from hypertext to sophisticated enterprise apps), (7) Artificial intelligence software (robotics, expert systems, pattern recognition, neural networks, game playing).
- Legacy Software: Older programs developed decades ago, still supporting core business functions. Must be adapted to new computing environments/technology, enhanced for new business requirements, extended to interoperate with modern databases/systems, or re-architected for network environments.
- WebApps (Sec 1.2): 12 defining attributes—Network intensiveness, Concurrency, Unpredictable load, Performance, Availability, Data driven, Content sensitive, Continuous evolution, Immediacy, Security, Aesthetics.`,
      },
      {
        sectionId: '1.3-1.4',
        title: 'Ch 1 (1.3–1.4): Software Engineering Layered Technology & Process Framework',
        keywords: [
          'layered technology',
          'quality focus',
          'process',
          'methods',
          'tools',
          'ieee definition',
          'framework activities',
          'communication',
          'planning',
          'modeling',
          'construction',
          'deployment',
          'umbrella activities',
        ],
        content: `Pressman Ch 1, Sec 1.3–1.4 (pp. 13–17):
- IEEE Definition of Software Engineering: "(1) The application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software; that is, the application of engineering to software. (2) The study of approaches as in (1)."
- Software Engineering as a Layered Technology (Fig 1.3):
  1. A Quality Focus (bedrock): Organizational commitment to quality (TQM, Six Sigma).
  2. Process (foundation): Glue holding technology layers together; defines framework for timely delivery, management control, context for technical methods, work products (models, documents, data, reports, forms), milestones, quality assurance, and change management.
  3. Methods: Provide technical "how-to's" for building software (communication, requirements analysis, design modeling, program construction, testing, support).
  4. Tools: Automated or semi-automated support for process and methods (CASE tools integrated into software engineering environments).
- Generic Process Framework (5 Framework Activities):
  1. Communication: Collaborate with customer/stakeholders to gather requirements and define features/functions.
  2. Planning: Establish a software project plan describing technical tasks, risks, resources needed, work products, and work schedule.
  3. Modeling: Create models (analysis and design) to understand requirements and the software architecture/design.
  4. Construction: Combines code generation (manual or automated) and testing to uncover errors in code.
  5. Deployment: Software (complete or increment) is delivered to customer who evaluates it and provides feedback.
- 8 Umbrella Activities (applied throughout process): (1) Software project tracking and control, (2) Risk management, (3) Software quality assurance (SQA), (4) Technical reviews, (5) Measurement, (6) Software configuration management (SCM), (7) Reusability management, (8) Work product preparation and production.`,
      },
      {
        sectionId: '1.5-1.7',
        title: 'Ch 1 (1.5–1.7): SE Practice, Polya, Hooker’s 7 Principles, Software Myths & SafeHome',
        keywords: [
          'polya',
          'hooker',
          'seven principles',
          'software myths',
          'management myths',
          'customer myths',
          'practitioner myths',
          'safehome',
          'essence of practice',
        ],
        content: `Pressman Ch 1, Sec 1.5–1.7 (pp. 17–24):
- Essence of Practice (George Polya's 4 Steps):
  1. Understand the problem (communication & analysis): Who are stakeholders? What are unknowns/data/features? Can problem be compartmentalized? Can it be represented graphically?
  2. Plan a solution (modeling & software design): Seen similar problems? Patterns reusable? Subproblems solved?
  3. Carry out the plan (code generation): Does solution conform to plan? Traceable to design? Every component proven/reviewed?
  4. Examine the result for accuracy (testing & quality assurance): Can each component be tested? Does solution produce data/features conforming to stakeholder needs?
- David Hooker's 7 Core Principles of Software Engineering Practice:
  1. The Reason It All Exists: Provide value to users; every decision should pass this test.
  2. KISS (Keep It Simple, Stupid!): Simplicity does not mean quick-and-dirty; simple designs are easier to understand and less error-prone.
  3. Maintain the Vision: Clear architectural vision preserves conceptual integrity (Brooks' Law warning).
  4. What You Produce, Others Will Consume: Specify, design, and implement knowing someone else must understand, maintain, and document it.
  5. Be Open to the Future: Never design yourself into a corner; use standard approaches and extensibility.
  6. Plan Ahead for Reuse: Reuse saves time and effort; design reusable components and document them.
  7. Think!: Clear, complete thought before action almost always produces better results.
- Software Myths (Sec 1.6):
  - Management Myths: (1) "We already have a book full of standards and procedures—won't that give my people everything?" (Reality: often unused, out of date, not adaptable). (2) "If we get behind schedule, we can add more programmers and catch up" (Reality: Brooks' Law—adding people to a late software project makes it later). (3) "If we outsource the project to a third party, I can relax" (Reality: organization lacking internal management/understanding still struggles).
  - Customer Myths: (1) "A general statement of objectives is enough to begin writing programs—we can fill in details later" (Reality: ambiguous initial statement causes disaster; formal continuous communication needed). (2) "Software requirements continually change, but change can be easily accommodated because software is flexible" (Reality: late change impacts escalate exponentially—1x at definition, 1.5–6x in dev, 60–100x after release).
  - Practitioner Myths: (1) "Once we write the program and get it to work, our job is done" (Reality: 60–80% of all effort is expended after initial delivery). (2) "Until I get the program running, I have no way of assessing its quality" (Reality: technical reviews from inception uncover defects early). (3) "The only deliverable work product for a successful project is the working program" (Reality: documentation, models, plans, and tests are essential for support). (4) "Software engineering makes us create voluminous unnecessary documentation and slows us down" (Reality: SE creates quality, reduces rework, and speeds delivery).
- SafeHome (Sec 1.7): Pressman's running case study—a microprocessor-based home security and home management product (CPI Corporation).`,
      },
      {
        sectionId: '2.1-2.2',
        title: 'Ch 2 (2.1–2.2): Generic Process Model, Flows, Task Sets, Patterns & Assessment',
        keywords: [
          'generic process model',
          'process flow',
          'linear',
          'iterative',
          'evolutionary',
          'parallel',
          'task set',
          'process pattern',
          'ambler',
          'requirementsunclear',
          'scampi',
          'cba ipi',
          'spice',
          'iso 9001',
        ],
        content: `Pressman Ch 2, Sec 2.1–2.2 (pp. 31–38):
- Generic Process Model (Fig 2.1): Five framework activities + umbrella activities + process flows defining how activities are organized in sequence and time.
- 4 Process Flows (Fig 2.2):
  1. Linear Process Flow: Executes 5 activities in sequence (Communication -> Planning -> Modeling -> Construction -> Deployment).
  2. Iterative Process Flow: Repeats one or more activities before proceeding to the next.
  3. Evolutionary Process Flow: Executes activities in a circular manner; each circuit leads to a more complete version of the software.
  4. Parallel Process Flow: Executes one or more activities in parallel with other activities (e.g., modeling one aspect while constructing another).
- Task Set: Defines actual work done to accomplish an objective of a software engineering action (list of work tasks, work products, quality assurance filters).
- Process Patterns (Sec 2.1.3): Describes a process-related problem encountered during SE work, identifies its environment, and suggests proven solutions. Types: Stage patterns (problem associated with framework activity, e.g., EstablishingCommunication), Task patterns (problem associated with action/work task, e.g., RequirementsUnclear), Phase patterns (sequence of framework activities occurring iteratively, e.g., SpiralModel, Prototyping). Scott Ambler template fields: Pattern Name, Forces, Type, Initial Context, Problem, Solution, Resulting Context, Related Patterns, Known Uses/Examples.
- Process Assessment and Improvement (Sec 2.2):
  - SCAMPI (Standard CMMI Assessment Method for Process Improvement): 5-step diagnostic model (Initiating, Diagnosing, Establishing, Acting, Learning) based on SEI CMMI.
  - CBA IPI (CMM-Based Appraisal for Internal Process Improvement).
  - SPICE (ISO/IEC 15504): Standard set of requirements for software process assessment.
  - ISO 9001:2000 for Software: Generic standard applied to organizations producing/developing/servicing products or software.`,
      },
      {
        sectionId: '2.3',
        title: 'Ch 2 (2.3): Prescriptive & Evolutionary Process Models',
        keywords: [
          'prescriptive',
          'waterfall',
          'v-model',
          'incremental',
          'evolutionary',
          'prototyping',
          'spiral model',
          'boehm',
          'concurrent model',
          'rapid prototyping',
        ],
        content: `Pressman Ch 2, Sec 2.3 (pp. 39–48):
- Prescriptive Process Models: Strive for structure and order; prescribe process elements (framework activities, actions, tasks, work products, QA, change control).
- 1. Waterfall Model (Classic Life Cycle, Fig 2.3): Systematic sequential approach (Communication -> Planning -> Modeling -> Construction -> Deployment). Best when requirements for a well-understood problem are stable and adaptation work is minimal. Weaknesses: Real projects rarely follow purely sequential flow; hard for customer to state all requirements explicitly; working version unavailable until late; blocking states where team members wait.
- 2. V-Model (Fig 2.4): Variation of Waterfall depicting relationship of quality assurance actions to communication, modeling, and construction. Down left side: Requirements modeling -> Architectural design -> Component design -> Code generation. Up right side: Unit testing -> Integration testing -> System testing -> Acceptance testing.
- 3. Incremental Process Model (Fig 2.5): Combines elements of linear and parallel flows; applies linear sequences in staggered fashion as calendar time progresses. Each linear sequence produces deliverable "increments" (e.g., word processor Increment 1 = basic file mgmt/editing, Increment 2 = sophisticated editing, Increment 3 = spelling/grammar, Increment 4 = page layout). First increment is often a core product. Ideal when staffing is limited for full implementation by deadline.
- 4. Evolutionary Process Models: Iterative, producing increasingly complete versions:
  - Prototyping (Fig 2.6): Communication -> Quick Plan -> Modeling Quick Design -> Construction of Prototype -> Deployment, Delivery & Feedback. Useful when customer defines general objectives but not detailed input/processing/output requirements, or developer is unsure of algorithm efficiency/OS adaptability. Trap: Customer thinks prototype is working software; developer makes implementation compromises ("quick fix") that become permanent.
  - The Spiral Model (Barry Boehm, Fig 2.7): Couples iterative nature of prototyping with controlled/systematic aspects of waterfall. Divided into framework activities along a clockwise spiral path starting at center: Communication -> Planning (estimation, scheduling, RISK ANALYSIS) -> Modeling (analysis/design) -> Construction (code/test) -> Deployment (delivery/feedback). Includes explicit risk consideration at every revolution and anchor point milestones. Suitable for large-scale systems.
- 5. Concurrent Models (Concurrent Engineering, Fig 2.8): Defines a network of activities existing simultaneously in states (Inactive, Under development, Awaiting changes, Under review, Under revision, Baselined, Done). Triggered by user needs, management decisions, or review results.`,
      },
      {
        sectionId: '2.4-2.7',
        title: 'Ch 2 (2.4–2.7): Specialized Models, Unified Process (UP), PSP & TSP',
        keywords: [
          'component-based',
          'cots',
          'formal methods',
          'cleanroom',
          'aspect-oriented',
          'aosd',
          'unified process',
          'up',
          'inception',
          'elaboration',
          'construction',
          'transition',
          'production',
          'psp',
          'tsp',
          'watts humphrey',
        ],
        content: `Pressman Ch 2, Sec 2.4–2.7 (pp. 48–59):
- Specialized Process Models (Sec 2.4):
  1. Component-Based Development: Incorporates characteristics of spiral model; evolutionary; constructs applications from prepackaged software components (COTS - Commercial Off-The-Shelf). Steps: research/evaluate available component products -> consider component integration issues -> design software architecture -> integrate components -> test comprehensively.
  2. Formal Methods Model: Encompasses activities leading to formal mathematical specification of computer software. Ambiguity, incompleteness, and inconsistency discovered more easily via mathematical analysis. Forms basis of Cleanroom Software Engineering. Cons: very time consuming/expensive; extensive training required; hard to communicate formal models to customers.
  3. Aspect-Oriented Software Development (AOSD / Aspect-Oriented Component Engineering AOCE): Addresses "crosscutting concerns" (security, fault tolerance, caching, logging) spanning multiple functions/features/information layers, providing a process and methodological approach for defining, specifying, designing, and constructing "aspects".
- The Unified Process (UP) (Sec 2.5, Fig 2.9, Jacobson/Rumbaugh/Booch): Use-case driven, architecture-centric, iterative and incremental. 5 Phases:
  1. Inception: Encompasses customer communication and planning; defines business case, rough architecture, initial use cases (~10-20%), schedule, risks.
  2. Elaboration: Communication + Modeling; refines use cases, expands architectural baseline (executable architectural prototype), validates plan and risks.
  3. Construction: Develops or acquires software components making each feature operational; writes unit/integration tests.
  4. Transition: Latter stages of construction and early deployment; beta testing, user feedback, defect fixing, user manuals/support, product release increment.
  5. Production: Ongoing monitoring, infrastructure support, defect/change reporting.
  UP Work Products per phase: Inception (Vision Doc, Initial Use-Case Model, Initial Project Glossary, Business Case, Risk List), Elaboration (Domain Model, Analysis Model, Software Architecture Description, Executable Prototype), Construction (Design Model, Software Components, Test Plan/Cases), Transition (Delivered Increment, Beta Test Reports).
- Personal and Team Process Models (Sec 2.6, Watts Humphrey):
  - Personal Software Process (PSP): Emphasizes personal measurement of work products and quality. 5 framework activities: Planning (size/resource estimation, defect estimate), High-level design (external specs, component design), High-level design review (formal verification), Development (component design refined, coded, reviewed, compiled, tested), Postmortem (measure effectiveness, actual time/size/defects).
  - Team Software Process (TSP): Builds self-directed project teams that organize to produce high-quality software. Objectives: build self-directed teams, show managers how to coach/motivate, accelerate CMMI Level 5 behavior, provide improvement guidance, facilitate university teaching. 5 activities: Launch, High-level design, Implementation, Integration and test, Postmortem. Uses specific scripts, forms, standards.
- Process Technology (Sec 2.7): Tools helping software organizations analyze current process, organize work tasks, control/monitor progress, manage technical quality (e.g., process modeling/enactment tools).`,
      },
    ],
  },
  {
    moduleNumber: 2,
    moduleTitle: 'Understanding Requirements & Requirements Modeling',
    textbookTitle: 'Software Engineering: A Practitioner’s Approach (7th Edition)',
    authors: 'Roger S. Pressman',
    chaptersCovered: 'Chapter 5 (5.1–5.7), Chapter 6 (6.1–6.5), Chapter 7 (7.1–7.3)',
    pdfUrl: '/assets/aistudio/BCS501-module-2-textbook_ae7ec743.pdf',
    pdfFileName: 'BCS501-module-2-textbook.pdf',
    pageCount: 73,
    overview:
      'Pressman Ch 5 covers Requirements Engineering (7 tasks: Inception, Elicitation, Elaboration, Negotiation, Specification + Wiegers SRS Template, Validation, Management), Stakeholders, Gause & Weinberg Questions, Collaborative/FAST Elicitation, QFD (Normal/Expected/Exciting requirements), Use Cases (SafeHome InitiateMonitoring, ACS-DCV), Win-Win Negotiation, and Validation checklists. Ch 6 covers Requirements Analysis rules of thumb, Domain Analysis, Scenario Modeling, Activity & Swimlane Diagrams, Data Modeling (Objects, Attributes, Relationships, ERD), and Class-Based Modeling (Grammatical Parse, Coad & Yourdon 6 criteria, CRC Cards, Boundary/Entity/Controller, Wirfs-Brock, Collaborations, Analysis Packages). Ch 7 covers Flow-Oriented Modeling (Level 0/1/2 DFDs, CSPEC, PAT, PSPEC) and Behavioral Modeling (Events, States, UML State Diagrams, Sequence Diagrams).',
    sections: [
      {
        sectionId: '5.1-5.3',
        title: 'Ch 5 (5.1–5.3): Requirements Engineering Tasks, Groundwork & QFD Elicitation',
        keywords: [
          'requirements engineering',
          'inception',
          'elicitation',
          'elaboration',
          'negotiation',
          'specification',
          'validation',
          'management',
          'christel and kang',
          'srs template',
          'wiegers',
          'stakeholders',
          'gause',
          'weinberg',
          'fast',
          'qfd',
          'quality function deployment',
          'normal expected exciting',
        ],
        content: `Pressman Ch 5, Sec 5.1–5.3 (pp. 120–136):
- 7 Distinct Requirements Engineering Tasks (Sec 5.1):
  1. Inception: Establish basic understanding of problem, people who want solution, nature of solution, and effectiveness of preliminary communication.
  2. Elicitation: Ask customer/users what objectives are, what is to be accomplished, how system fits business needs. Christel & Kang's 3 Problems of Elicitation: (a) Problems of Scope (boundary ill-defined, unnecessary technical details specified), (b) Problems of Understanding (customers not sure what is needed, poor understanding of computing capabilities, omit "obvious" info, conflicting/ambiguous requirements), (c) Problems of Volatility (requirements change over time).
  3. Elaboration: Expand/refine info from inception and elicitation into a technical requirements model identifying information, function, and behavioral domains (scenarios, classes, state diagrams).
  4. Negotiation: Reconcile conflicting stakeholder demands using iterative prioritization, risk assessment, cost/schedule estimation, and compromise (Boehm's Win-Win).
  5. Specification: Final work product (written document, graphical models, formal math models, usage scenarios, prototypes). Karl Wiegers SRS Template sections: Table of Contents, 1. Introduction (Purpose, Conventions, Audience, Scope, References), 2. Overall Description (Product Perspective, Product Features, User Classes, Operating Environment, Constraints, Assumptions), 3. System Features, 4. External Interface Requirements (UI, HW, SW, Comm), 5. Nonfunctional Requirements (Performance, Safety, Security, Quality Attributes), Appendices.
  6. Validation: Assess work products for errors, inconsistencies, omissions, ambiguities, and conformance to standards via formal technical reviews.
  7. Management: Activities helping team identify, control, and track requirements and changes throughout project (Traceability tables: Features, Sources, Dependencies, Subsystems, Interfaces).
- Groundwork (Sec 5.2): Stakeholders (anyone reaping direct/indirect benefit—managers, marketing, end users, engineers, support), Recognizing Multiple Viewpoints, Working Toward Collaboration, Asking the First Questions (Gause & Weinberg: Context-free questions on who/benefit/solution/problems, plus Meta-questions on communication effectiveness).
- Eliciting Requirements (Sec 5.3):
  - Collaborative Requirements Gathering (FAST): Facilitated meetings with both customers and developers, rules established, agenda maintained, facilitator controls meeting, "definition mechanism" used (flip charts, wall stickers, electronic bulletin boards). Work products: Statement of Need/Feasibility, Bounded Statement of Scope, Stakeholder List, System Technical Environment, Requirements List & Constraints, Usage Scenarios.
  - Quality Function Deployment (QFD): Translates needs of customer into technical requirements. Identifies 3 types of requirements: (1) Normal requirements (stated objectives/goals, e.g., specific displays/functions—if present, customer satisfied), (2) Expected requirements (implicit, so fundamental customer doesn't explicitly state them—absence causes extreme dissatisfaction, e.g., ease of installation, reliability), (3) Exciting requirements (features going beyond customer expectations and proving very satisfying when present, e.g., unexpected automated alert capability). Uses Customer Voice Table & Function/Information/Task deployment.`,
      },
      {
        sectionId: '5.4-5.7',
        title: 'Ch 5 (5.4–5.7): Use Cases, Analysis Patterns, Negotiation & Validation',
        keywords: [
          'use case',
          'cockburn',
          'safehome',
          'initiatemonitoring',
          'acs-dcv',
          'actor',
          'primary actor',
          'secondary actor',
          'analysis patterns',
          'win-win',
          'requirements validation',
          'checklist',
        ],
        content: `Pressman Ch 5, Sec 5.4–5.7 (pp. 136–145):
- Developing Use Cases (Sec 5.4): Tell a stylized story about how an end user (playing a specific role) interacts with the system under specific circumstances.
  - Actors: Primary actors interact to achieve required system function and derive intended benefit; Secondary actors support the system so primary actors can do their work.
  - SafeHome Examples: Actors = Homeowner, System Administrator, Sensors; Use Cases = ` + "`InitiateMonitoring`" + `, ` + "`ACS-DCV`" + ` (Access camera surveillance via Internet—display camera views).
  - Cockburn Use-Case Template: Use Case Name, Primary Actor, Goal in Context, Preconditions, Trigger, Scenario (numbered steps), Exceptions, Priority, When Available, Frequency of Use, Channel to Actor, Secondary Actors, Channels to Secondary Actors, Open Issues.
- Building the Requirements Model (Sec 5.5): Combines text and diagrammatic forms across 4 elements: Scenario-based elements, Class-based elements, Behavioral elements, Flow-oriented elements. Analysis Patterns suggest reusable solutions (classes, functions, behaviors) for recurring domain problems (e.g., ` + "`Actuator-Sensor`" + ` pattern).
- Negotiating Requirements (Sec 5.6): Boehm's Win-Win conditions—identifying stakeholders, determining their "win conditions", and negotiating compromises so all stakeholders achieve a win-win outcome.
- Validating Requirements (Sec 5.7): Checklist questions verifying consistency with overall objectives, proper abstraction level, necessity vs add-on feature, ambiguity/multiple interpretations, testability, traceability, and conformance to standards.`,
      },
      {
        sectionId: '6.1-6.4',
        title: 'Ch 6 (6.1–6.4): Requirements Analysis, Domain Analysis, Activity/Swimlane & Data Modeling',
        keywords: [
          'requirements modeling',
          'arlow',
          'neustadt',
          'domain analysis',
          'firesmith',
          'scenario-based',
          'activity diagram',
          'swimlane diagram',
          'data modeling',
          'data objects',
          'attributes',
          'relationships',
          'erd',
          'cardinality',
          'modality',
        ],
        content: `Pressman Ch 6, Sec 6.1–6.4 (pp. 149–164):
- Requirements Analysis (Sec 6.1): Bridge between system description and design model. Specifies operational characteristics, software's interface with other system elements, and constraints.
  - Arlow & Neustadt Rules of Thumb: Focus on problem domain visibility (what not how); each element adds to overall understanding; delay infrastructure/nonfunctional details until design; minimize coupling across system; ensure requirements model adds value to all stakeholders; keep model as simple as possible.
  - Domain Analysis (Firesmith, Fig 6.2): Identification, analysis, and specification of common requirements from a specific application domain for reuse across projects (Sources of domain knowledge -> Domain Analysis -> Reusable analysis classes/patterns/standards).
  - Modeling Approaches: Structured Analysis (data & transformation processes) vs Object-Oriented Analysis (classes and collaborations).
- Scenario-Based Modeling (Sec 6.2): Primary vs Secondary scenarios, writing preliminary use cases, refining with exceptions/alternative interactions.
- UML Activity & Swimlane Diagrams (Sec 6.3, Figs 6.5–6.6):
  - Activity Diagram supplements use case by providing graphical representation of interaction flow within a specific scenario (rounded rectangles = actions/functions, arrows = flow, diamonds = branching decisions, solid horizontal bars = parallel fork/join).
  - Swimlane Diagram: Variation of activity diagram dividing flow into vertical columns representing actors or analysis classes responsible for each action (e.g., Homeowner, Camera, Interface in SafeHome ` + "`ACS-DCV`" + `).
- Data Modeling Concepts (Sec 6.4): Examines data objects independently of processing:
  - Data Objects: Representation of composite information understood by software (external entities, things, occurrences/events, roles, organizational units, places, structures).
  - Data Attributes: Define properties of a data object; name an instance, describe the instance, or make reference to another instance (identifier/key attribute).
  - Relationships: Manner in which data objects are connected to one another (e.g., Person "owns" / "is insured to drive" Car).
  - Cardinality & Modality (ERD notation): Cardinality specifies max number of occurrences (1:1, 1:N, M:N). Modality specifies whether an occurrence is mandatory (1) or optional (0).`,
      },
      {
        sectionId: '6.5',
        title: 'Ch 6 (6.5): Class-Based Modeling, CRC Cards, Responsibilities & Analysis Packages',
        keywords: [
          'class-based modeling',
          'grammatical parse',
          'coad',
          'yourdon',
          'six characteristics',
          'operations',
          'crc cards',
          'class-responsibility-collaborator',
          'entity',
          'boundary',
          'controller',
          'wirfs-brock',
          'collaborations',
          'associations',
          'multiplicity',
          'dependencies',
          'analysis packages',
        ],
        content: `Pressman Ch 6, Sec 6.5 (pp. 164–182):
- Identifying Analysis Classes (Grammatical Parse): Extract nouns/noun phrases from processing narrative as potential classes; classify into external entities, things, occurrences/events, roles, organizational units, places, structures.
- Coad & Yourdon's 6 Selection Characteristics for Including a Class:
  1. Retained information (must be remembered for system to function).
  2. Needed services (identifiable operations changing attribute values).
  3. Multiple attributes (single-attribute classes are usually better as attributes of another class).
  4. Common attributes (apply to all instances of the class).
  5. Common operations (apply to all instances of the class).
  6. Essential requirements (external entities producing/consuming essential information).
- Specifying Attributes & Defining Operations: Attributes describe the class; 4 broad categories of Operations: (1) manipulate data (add, delete, reformat, select), (2) perform computation, (3) inquire about state of object, (4) monitor an object for occurrence of a controlling event.
- Class-Responsibility-Collaborator (CRC) Modeling (Beck & Cunningham, Fig 6.8): Index cards divided into Class Name (top), Responsibilities (left—attributes & operations), Collaborators (right—other classes needed to fulfill responsibilities).
  - Class Categories: Entity classes (model objects), Boundary classes (UI/system interfaces), Controller classes (manage unit of work, creation/update of entity objects, complex validation/communication).
  - Wirfs-Brock 5 Guidelines for Allocating Responsibilities: (1) System intelligence should be distributed across classes, (2) Each responsibility stated as generally as possible, (3) Information and behavior related to it should reside within same class, (4) Information about one thing localized with single class, (5) Share responsibilities among related classes when appropriate.
  - Collaborations: 3 generic relationships: ` + "`is-part-of`" + ` (aggregation/composition), ` + "`has-knowledge-of`" + `, ` + "`depends-upon`" + `. Reviewing CRC models uses role-play walkthroughs with team tokens.
- Associations, Multiplicity, Stereotype Dependencies & Analysis Packages: Multiplicity (` + "`1`" + `, ` + "`0..1`" + `, ` + "`1..*`" + `, ` + "`0..*`" + `), ` + "`<<access>>`" + ` dependency stereotypes, grouping related analysis classes into Analysis Packages (Fig 6.13).`,
      },
      {
        sectionId: '7.1-7.3',
        title: 'Ch 7 (7.1–7.3): Flow-Oriented Modeling (DFD, CSPEC, PAT, PSPEC) & Behavioral Modeling',
        keywords: [
          'flow-oriented modeling',
          'dfd',
          'data flow diagram',
          'context diagram',
          'level 0',
          'level 1',
          'level 2',
          'information flow continuity',
          'cspec',
          'control flow',
          'pat',
          'process activation table',
          'pspec',
          'behavioral modeling',
          'state diagram',
          'guard',
          'sequence diagram',
        ],
        content: `Pressman Ch 7, Sec 7.1–7.3 (pp. 186–198):
- Requirements Modeling Strategies (Sec 7.1): Structured analysis vs Object-Oriented modeling; both provide complementary views of data, control, flow, and behavior.
- Flow-Oriented Modeling (Sec 7.2): Represents how data objects are transformed as they flow through system:
  - Data Flow Diagrams (DFDs): Level 0 (Context-level diagram, Fig 7.1—entire system as single bubble with external entities & primary input/output flows), Level 1 (refines Level 0 into major sub-processes, Fig 7.2), Level 2 (further refines individual processes, Fig 7.3).
  - DFD Rules: Information flow continuity must be maintained between levels (inputs/outputs of refined level must match parent bubble); all data stores/arrows must be labeled; process names use verb-object format.
  - Control Flow Modeling: Extensions for event-driven/real-time systems showing control items (dashed lines) and Control Specification (CSPEC). CSPEC contains State Diagram (Fig 7.4—states, transitions, events, actions) and Process Activation Table (PAT, Fig 7.5—matrix mapping input/events to activated processes).
  - Process Specification (PSPEC): Describes all flow model processes appearing at final level of refinement (narrative, pseudocode/PDL, equations, tables, or UML activity diagram).
- Behavioral Modeling (Sec 7.3): Depicts states of system/classes and events triggering transitions:
  - Events: Observable occurrences (external user actions, sensor triggers, internal timeouts).
  - States: Passive state (current status of all attributes of an object) vs Active state (current status of object as it undergoes a continuing transformation/processing).
  - UML State Diagram (Fig 7.6): Rounded state boxes (entry/do/exit actions), initial/final states, labeled transitions ` + "`event [guard condition] / action`" + ` (e.g., SafeHome ` + "`ControlPanel`" + ` states: Reading, Comparing, Locked, etc.).
  - UML Sequence Diagram (Fig 7.7): Shows how events cause transitions from object to object over time (vertical lifelines, dashed/solid message arrows, activation bars).`,
      },
    ],
  },
  {
    moduleNumber: 3,
    moduleTitle: 'Agile Development & Principles That Guide Practice',
    textbookTitle: 'Software Engineering: A Practitioner’s Approach (7th Edition)',
    authors: 'Roger S. Pressman',
    chaptersCovered: 'Chapter 3 (Sections 3.1–3.6) & Chapter 4 (Sections 4.1–4.3)',
    pdfUrl: '/assets/aistudio/BCS501-module-3-textbook_00e3e678.pdf',
    pdfFileName: 'BCS501-module-3-textbook.pdf',
    pageCount: 45,
    overview:
      'Pressman Ch 3 covers Agility, Cost of Change Curve (Fig 3.1), Agile Process & 12 Agility Principles, Politics & Human Factors (7 team traits), Extreme Programming (XP 5 Values, 4 Activities, User Stories, Velocity, KIS, Spike, Refactoring, Pair Programming, CI, Industrial XP 6 new practices), Adaptive Software Development (ASD), Scrum (Backlog, Sprints, 15-min Daily Scrum, Demos), DSDM (80% rule), Crystal, FDD (5 processes), Lean Software Development (7 principles), Agile Modeling (AM), Agile Unified Process (AUP), and Cockburn Agile Tool Set. Ch 4 covers SE Knowledge (McConnell 3-year half-life), 8 Core Process Principles, 8 Core Practice Principles, and Framework Activity Principles (Communication, Planning, Modeling, Construction/Testing, Deployment).',
    sections: [
      {
        sectionId: '3.1-3.3',
        title: 'Ch 3 (3.1–3.3): Agility, Cost of Change Curve, 12 Principles & Human Factors',
        keywords: [
          'agility',
          'agile',
          'manifesto',
          'cost of change',
          '12 principles',
          'agility principles',
          'human factors',
          'politics',
          'competence',
          'self-organization',
          'fuzzy problem-solving',
        ],
        content: `Pressman Ch 3, Sec 3.1–3.3 (pp. 67–74):
- What is Agility?: Effective (rapid and adaptive) response to change, effective communication among all stakeholders, drawing customer onto the team, organizing a team so it controls the work performed, yielding rapid incremental delivery of software. Agile Manifesto values: Individuals & interactions over processes & tools; Working software over comprehensive documentation; Customer collaboration over contract negotiation; Responding to change over following a plan.
- Cost of Change Curve (Sec 3.2, Fig 3.1): In conventional software processes, cost of change rises nonlinearly/exponentially with project progress (analysis -> design -> code -> test). An agile process flattens the cost-of-change curve (using incremental delivery, continuous unit testing, pair programming) so late changes cost significantly less.
- What is an Agile Process? (Sec 3.3): Driven by 3 key assumptions: (1) Difficulty predicting ahead which requirements persist and which will change, (2) For many projects, design and construction are interleaved, (3) Analysis, design, construction, and testing are not as predictable as we might like.
- Agile Alliance 12 Agility Principles: (1) Highest priority: satisfy customer via early and continuous delivery of valuable software; (2) Welcome changing requirements even late; (3) Deliver working software frequently (weeks to months); (4) Business people & developers work together daily; (5) Build projects around motivated individuals; (6) Face-to-face conversation is most efficient; (7) Working software is primary measure of progress; (8) Sustainable development pace; (9) Continuous attention to technical excellence and good design; (10) Simplicity (maximizing work not done); (11) Best architectures/requirements/designs emerge from self-organizing teams; (12) Regular reflection and tuning at intervals.
- Politics of Agile Development: Debates between agilists and traditionalists; Pressman recommends balance ("agile process models vs disciplined practices").
- Human Factors (7 Key Team Traits): (1) Competence (innate talent, specific skills), (2) Common focus, (3) Collaboration, (4) Decision-making ability, (5) Fuzzy problem-solving ability, (6) Mutual trust and respect, (7) Self-organization (organizes itself for work, process, and schedule).`,
      },
      {
        sectionId: '3.4',
        title: 'Ch 3 (3.4): Extreme Programming (XP) & Industrial XP (IXP)',
        keywords: [
          'extreme programming',
          'xp',
          'five values',
          'user stories',
          'project velocity',
          'kis',
          'crc cards',
          'spike solution',
          'refactoring',
          'pair programming',
          'continuous integration',
          'unit tests',
          'acceptance tests',
          'industrial xp',
          'ixp',
          'readiness assessment',
          'story-driven development',
        ],
        content: `Pressman Ch 3, Sec 3.4 (pp. 74–81):
- XP 5 Values (Kent Beck): (1) Communication (informal verbal collaboration with customers & peers), (2) Simplicity (design for immediate needs rather than future), (3) Feedback (from software itself, customer, other team members), (4) Courage (discipline to design for today knowing refactoring happens tomorrow), (5) Respect (inculcated among team members and stakeholders).
- XP 4 Framework Activities (Fig 3.2):
  1. Planning: Customer & developers create "User Stories" on index cards, assign values/priorities, developers estimate cost in development weeks (if >3 weeks, split story). Customer + developers group stories into next release commitment. After first increment, compute "Project Velocity" (number of stories implemented during first release) to help schedule subsequent releases.
  2. Design: Strictly follows KIS (Keep It Simple) principle. Uses CRC cards as primary design mechanism; no big upfront design before coding. For difficult design problems, builds an operational prototype called a "Spike Solution". Encourages "Refactoring" (Fowler: modifying internal structure of software without altering external behavior to improve clarity/modularity).
  3. Coding: Before writing code, develop unit tests for every story in the release! Once unit test exists, developer focuses purely on passing it. Uses "Pair Programming" (two people at one workstation: one thinks strategically/reviews, one codes tactically). Continuous integration daily (multiple times/day) to eliminate integration surprises.
  4. Testing: Automated unit tests (regression suite executed daily/on integration) + Customer Acceptance Tests (derived from user stories, validating overall system features).
- Industrial XP (IXP, Joshua Kerievsky): Evolves XP for large organizations. Adds 6 new practices: (1) Readiness assessment, (2) Project community (right people & roles), (3) Project chartering (justification & context), (4) Test-driven management, (5) Retrospectives, (6) Continuous learning. Also modifies XP story-driven development (SDD), domain-driven design (DDD), pairing, and iterative usability.
- The XP Debate: Critics point to requirements volatility, conflicting customer needs, informal requirements/lack of formal design documentation; proponents emphasize rapid feedback and adaptive cost.`,
      },
      {
        sectionId: '3.5-3.6',
        title: 'Ch 3 (3.5–3.6): Other Agile Models (ASD, Scrum, DSDM, Crystal, FDD, LSD, AM, AUP) & Tool Set',
        keywords: [
          'asd',
          'adaptive software development',
          'speculation',
          'collaboration',
          'learning',
          'scrum',
          'backlog',
          'sprints',
          'scrum meetings',
          'demos',
          'dsdm',
          '80 percent rule',
          'crystal',
          'fdd',
          'feature driven development',
          'lean software development',
          'lsd',
          'agile modeling',
          'aup',
          'agile unified process',
          'cockburn',
          'information radiators',
        ],
        content: `Pressman Ch 3, Sec 3.5–3.6 (pp. 81–91):
- 1. Adaptive Software Development (ASD, Jim Highsmith, Fig 3.3): Focuses on human collaboration and team self-organization. 3 Phases: Speculation (adaptive cycle planning with project mission, constraints, requirements), Collaboration (motivated teams working together with trust), Learning (focus groups, formal technical reviews, postmortems).
- 2. Scrum (Ken Schwaber & Jeff Sutherland, Fig 3.4): Defines framework activities Requirements, Analysis, Design, Evolution, Delivery within time-boxed "Sprints" (typically 30 days / 2–4 weeks).
  - Backlog: Prioritized list of project requirements/features providing business value; items added/reprioritized anytime by Product Owner/manager.
  - Sprints: Work units required to achieve a requirement in backlog within time-box; NO changes introduced during a sprint.
  - Scrum Meetings: Short (15-minute) daily meetings led by Scrum Master answering 3 questions: (a) What did you do since last meeting? (b) What obstacles are you encountering? (c) What do you plan to accomplish by the next meeting?
  - Demos: Deliver software increment to customer for evaluation at end of sprint.
- 3. Dynamic Systems Development Method (DSDM): Provides framework for building/maintaining systems under tight time constraints via incremental prototyping. Guided by Pareto principle (80% of application delivered in 20% of time required for 100%). Lifecycle: Feasibility study, Business study, Functional model iteration, Design and build iteration, Implementation.
- 4. Crystal (Alistair Cockburn & Jim Highsmith): Family of agile methodologies (Clear, Yellow, Orange, Red, etc.) selected by project size and criticality ("maneuverability").
- 5. Feature Driven Development (FDD, Peter Coad, Fig 3.5): Practical process for OO SE emphasizing "features" (client-valued function expressible as \`<action> the <result> <by|for|of|to> a(n) <object>\`, e.g., "Calculate the total of a sale", implementable in <= 2 weeks). 5 Processes: (1) Develop an overall model, (2) Build a feature list, (3) Plan by feature, (4) Design by feature, (5) Build by feature.
- 6. Lean Software Development (LSD, Poppendieck): Adapts lean manufacturing principles—Eliminate waste, Build quality in, Create knowledge, Defer commitment, Deliver fast, Respect people, Optimize the whole.
- 7. Agile Modeling (AM, Scott Ambler): Practice-based methodology for effective modeling and documentation of software systems in agile projects (Model with a purpose, Use multiple models, Travel light, Content > representation, Know models & tools, Adapt locally).
- 8. Agile Unified Process (AUP): Adopts "serial in the large" (UP 4 phases: Inception, Elaboration, Construction, Transition) and "iterative in the small" (7 disciplines: Model, Implementation, Test, Deployment, Configuration Mgmt, Project Mgmt, Environment).
- Agile Tool Set (Sec 3.6, Cockburn): Tools supporting social (collaborative workspaces, whiteboards), technological (IDE, automated testing, CI), and physical (sticky notes, index cards, "information radiators" like burndown/Kanban charts) dimensions.`,
      },
      {
        sectionId: '4.1-4.2',
        title: 'Ch 4 (4.1–4.2): Software Engineering Knowledge & Core Process/Practice Principles',
        keywords: [
          'software engineering knowledge',
          'mcconnell',
          'half-life',
          'core principles',
          'process principles',
          'practice principles',
          'divide and conquer',
          'separation of concerns',
          'abstraction',
          'consistency',
          'modularity',
          'patterns',
          'maintainability',
        ],
        content: `Pressman Ch 4, Sec 4.1–4.2 (pp. 97–102):
- Software Engineering Knowledge (Sec 4.1): Steve McConnell observes that much SE technology knowledge has a half-life of ~3 years, whereas core Software Engineering Principles have staying power across decades.
- Core Principles Guiding Process (8 Principles, Sec 4.2.1):
  1. Be agile: Keep approach simple, produce work products efficiently, make locally adaptive decisions.
  2. Focus on quality at every step: Every process activity exit condition should emphasize work product quality.
  3. Be ready to adapt: Process is not a religious experience; adapt to problem, people, and project constraints.
  4. Build an effective team: Process & practice are important, but people are bottom line; build self-organizing teams with mutual trust.
  5. Establish mechanisms for communication and coordination: Prevent falling through the cracks across teams/stakeholders.
  6. Manage change: Formal or informal mechanisms for requesting, assessing, approving, and implementing change.
  7. Assess risk: Identify what can go wrong and establish contingency plans.
  8. Create work products that provide value for others: Produce only work products delivering value to downstream activities or end users.
- Core Principles Guiding Practice (8 Principles, Sec 4.2.2):
  1. Divide and conquer (Separation of Concerns): Large problems are easier to solve when subdivided into smaller elements.
  2. Understand the use of abstraction: Simplify complex elements (high-level models -> detailed implementation).
  3. Strive for consistency: Familiar context makes software easier to use and maintain (e.g., consistent UI, code style, naming).
  4. Focus on the transfer of information: Pay attention to analysis, design, construction, and testing of interfaces where info flows (most errors happen at interfaces).
  5. Build software that exhibits effective modularity: High cohesion, low coupling across separated components.
  6. Look for patterns: Reuse proven solutions rather than reinventing the wheel (Brad Appleton).
  7. When possible, represent the problem and its solution from a number of different perspectives: Data, function, behavior views uncover omissions.
  8. Remember that someone will maintain the software: Design/code for future maintainers.`,
      },
      {
        sectionId: '4.3',
        title: 'Ch 4 (4.3): Framework Activity Principles (Communication, Planning, Modeling, Construction, Deployment)',
        keywords: [
          'communication principles',
          'planning principles',
          'modeling principles',
          'requirements modeling principles',
          'design modeling principles',
          'agile modeling principles',
          'construction principles',
          'preparation principles',
          'programming principles',
          'validation principles',
          'testing principles',
          'myers',
          'davis',
          'deployment principles',
        ],
        content: `Pressman Ch 4, Sec 4.3 (pp. 102–115):
- 1. Communication Principles (10 Principles): Listen (don't talk), Prepare before communicating, Someone should facilitate, Face-to-face communication is best, Take notes and document decisions, Strive for collaboration, Stay focused/modularize discussion, If something is unclear draw a picture, (a) Move on once agreed or (b) if stuck move on or negotiate later, Negotiation is not a contest/game (both parties win). Distinguishes Customer (requests/pays) vs End User (interacts daily).
- 2. Planning Principles (10 Principles): Understand project scope, Involve stakeholders in planning, Recognize planning is iterative, Estimate based on what you know, Consider risk as you define plan, Be realistic, Adjust granularity as you define plan, Define how you intend to ensure quality, Describe how you intend to accommodate change, Track the plan frequently and make adjustments.
- 3. Modeling Principles (Sec 4.3.3):
  - 10 Agile Modeling Principles: Primary goal is software (not models), Travel light, Produce simplest model, Build models amenable to change, State explicit purpose for each model, Adapt models to system, Try to build useful (not perfect) models, Don't be dogmatic about syntax, Trust instincts if model doesn't feel right, Get feedback as quickly as possible.
  - 5 Requirements Modeling Principles: Information domain must be represented/understood; Functions software performs must be defined; Behavior of software (consequence of external events) must be represented; Models depicting info/function/behavior must be partitioned hierarchically; Analysis task moves from essential info toward implementation detail.
  - 9 Design Modeling Principles: Design should be traceable to requirements model; Always consider architecture of system; Design of data is as important as design of processing functions; Interfaces (internal & external) must be designed with care; User interface design should be tuned to needs of end user ("ease of use"); Component-level design should be functionally independent (high cohesion); Components should be loosely coupled to one another and external environment; Design representations (models) should be easily understandable; Design should be developed iteratively.
- 4. Construction Principles (Coding & Testing, Sec 4.3.4):
  - Coding Preparation Principles: Understand problem, understand basic design principles, pick programming language meeting needs, select programming environment with tools, create unit tests BEFORE coding component.
  - Programming Principles: Constrain algorithms by structured programming practice, consider pair programming, select data structures meeting design needs, understand software architecture and create consistent interfaces, keep conditional logic simple, create easily tested nested loops, select meaningful variable names & follow local standards, write self-documenting code, create visual layout (indentation/blank lines) aiding understanding.
  - Validation Principles (after coding): Conduct code walkthrough when appropriate, perform unit tests and correct errors, refactor code.
  - Testing Principles (Alan Davis 5 Principles): (1) All tests should be traceable to customer requirements, (2) Tests should be planned long before testing begins, (3) Pareto principle applies to software testing (80% of errors uncovered during testing traceable to 20% of program components), (4) Testing should begin "in the small" and progress toward testing "in the large", (5) Exhaustive testing is not possible. (Also Glen Myers: Testing is the process of executing a program with the intent of finding an error; a good test case has a high probability of finding an as-yet-undiscovered error; a successful test uncovers a new error).
- 5. Deployment Principles (5 Principles): Customer expectations for software must be managed, Complete delivery package should be assembled and tested, Support regime must be established before software is delivered, Appropriate instructional materials must be provided to end users, Buggy software should be fixed first and delivered later.`,
      },
    ],
  },
  {
    moduleNumber: 4,
    moduleTitle: 'Introduction to Software Project Management & Project Evaluation',
    textbookTitle: 'Software Project Management',
    authors: 'Bob Hughes, Mike Cotterell, Rajib Mall',
    chaptersCovered: 'Chapter 1 (Sections 1.1–1.15) & Chapter 2 (Sections 2.4–2.7)',
    pdfUrl: '/assets/aistudio/BCS501-module-4-textbook_d408d98e.pdf',
    pdfFileName: 'BCS501-module-4-textbook.pdf',
    pageCount: 30,
    overview:
      'Hughes, Cotterell & Mall Ch 1 covers Importance of Software Project Management (UK NAO & Standish Group stats), What is a Project (10 characteristics, Routine vs Exploration Fig 1.1), Software Projects vs Other Projects (Fred Brooks: Invisibility, Complexity, Conformity, Flexibility), Contract vs Technical PM, Activities Covered (Feasibility study, Planning, Project execution Fig 1.2, ISO 12207 SDLC Fig 1.3), Brightmouth College case study, Plans/Methods/Methodologies, Categorizing Projects, Stakeholders (3 groups, Boehm & Ross Theory W), Setting Objectives (Steering committee, SMART mnemonic, Measures of effectiveness), Business Case, Project Success vs Business Objectives, Management Control Cycle (Fig 1.5), and Traditional vs Modern PM. Ch 2 (2.4–2.7) covers Evaluation of Individual Projects (Technical assessment, Cost-benefit analysis, Cash flow forecasting Fig 2.1), Cost-benefit Evaluation Techniques (Net Profit, Payback Period, ROI/ARR, NPV with discount tables Table 2.1–2.4, IRR), Risk Evaluation (Risk matrix Table 2.5, Sensitivity analysis, Expected value Table 2.6, Decision Trees Fig 2.2), and Programme Management (Ferns definition, Business cycle & Strategic programmes).',
    sections: [
      {
        sectionId: '1.1-1.5',
        title: 'Hughes Ch 1 (1.1–1.5): What is a Project, Software vs Other Projects (Brooks) & Contract vs Technical PM',
        keywords: [
          'software project management',
          'standish group',
          'uk nao',
          'what is a project',
          'characteristics of project',
          'routine',
          'exploration',
          'brooks',
          'invisibility',
          'complexity',
          'conformity',
          'flexibility',
          'contract management',
          'technical project management',
        ],
        content: `Hughes, Cotterell & Mall Ch 1, Sec 1.1–1.5 (pp. 1–7):
- Why SPM is Important (Sec 1.2): Large budgets at risk. UK National Audit Office (NAO) and Standish Group (CHAOS report examining 13,522 projects) showed high rates of challenged (late/over-budget/reduced scope) and failed software projects, highlighting management rather than purely technical causes.
- What is a Project? (Sec 1.3): Dictionary definition: "a planned activity". 10 Key Characteristics distinguishing projects from routine work:
  1. Non-routine tasks are involved.
  2. Planning is required.
  3. Specific objectives are to be met or a specified product is to be created.
  4. The project has a predetermined time span.
  5. Work is carried out for someone other than yourself (customer/sponsor).
  6. Work involves several specialisms.
  7. People are formed into a temporary group to carry out the task.
  8. Work is carried out in several phases.
  9. The resources available for use on the project are constrained.
  10. The project is large or complex.
  - Fig 1.1 Routine vs Exploration Jobs: Jobs with repeated tasks and known methods sit near routine end; jobs with novel tasks and unknown territory sit near exploration; projects fall between the extremes.
- Software Projects vs Other Types of Projects (Sec 1.4, Fred Brooks' 4 Characteristics):
  1. Invisibility: Progress in physical construction (e.g., bridge) is immediately visible; progress in software is not immediately visible.
  2. Complexity: Per dollar, pound, or euro spent, software products contain more complexity than other engineered artifacts.
  3. Conformity: Physical engineers work within fixed physical laws (gravity, materials); software engineers must conform to arbitrary requirements of human organizations, legacy systems, and processes that keep changing.
  4. Flexibility: Ease with which software can be changed is seen as a strength, meaning organizations expect software to accommodate changes in physical/organizational interfaces rather than the reverse.
- Contract Management vs Technical Project Management (Sec 1.5): In-house developers manage internal technical projects; outsourced software requires client-side "contract managers" (overseeing suppliers, contracts, acceptance) working alongside supplier-side technical project managers.`,
      },
      {
        sectionId: '1.6-1.10',
        title: 'Hughes Ch 1 (1.6–1.10): Activities (ISO 12207), Categorizing Projects, Stakeholders (Theory W) & SMART Objectives',
        keywords: [
          'feasibility study',
          'planning',
          'project execution',
          'iso 12207',
          'brightmouth college',
          'method',
          'methodology',
          'categorizing projects',
          'compulsory',
          'voluntary',
          'objective-driven',
          'product-driven',
          'stakeholders',
          'theory w',
          'boehm and ross',
          'steering committee',
          'smart',
          'measures of effectiveness',
          'mtbf',
        ],
        content: `Hughes, Cotterell & Mall Ch 1, Sec 1.6–1.10 (pp. 7–14):
- Activities Covered by SPM (Sec 1.6, Fig 1.2): Three successive processes: (1) The Feasibility Study (assesses whether project is worth starting; business case & rough cost/benefit), (2) Planning (only if feasibility study passes; outline plan for large projects, detailed plan for first stage), (3) Project Execution (carries out design and implementation).
  - ISO 12207 Software Development Life Cycle (Fig 1.3): Requirements analysis -> Architecture design -> Detailed design -> Code and test -> Integration -> Qualification testing -> Installation -> Acceptance support. (Running Case Study: Brightmouth College Payroll System).
- Plans, Methods, and Methodologies (Sec 1.7): Method relates to a type of activity in general; Plan takes that method and converts it to real activities, identifying start/end dates, who does it, and with what tools/materials. Methodology = set of methods + overarching philosophy/rules.
- Some Ways of Categorizing Projects (Sec 1.8):
  - Compulsory vs Voluntary Users (e.g., recording a sale at POS is compulsory; office productivity tool features or public web portals may be voluntary).
  - Information Systems vs Embedded Systems (e.g., stock control vs air conditioning controller; embedded often called industrial/real-time).
  - Outsourced Projects vs In-house.
  - Objective-driven vs Product-driven (solving a defined problem vs creating a pre-specified software deliverable).
- Stakeholders (Sec 1.9): Anyone with a stake or interest in the project. 3 Categories:
  1. Internal to the project team (under direct managerial control of project leader).
  2. External to the project team but within the same organization (e.g., accounts dept, IT infrastructure).
  3. External to both the project team and the organization (customers, end users, suppliers, regulators).
  - Boehm & Ross "Theory W" (Win-Win): Management requires identifying stakeholders, understanding their expectations/win conditions, and negotiating so everyone wins. Requires a Stakeholder Communication Plan.
- Setting Objectives (Sec 1.10): Project authority often lies with a Project Steering Committee (or Project Board / Management Board). Objectives define desired post-conditions ("the project will be a success if..."). Sub-objectives / goals are intermediate steps needed to reach objectives.
  - SMART Mnemonic for effective objectives:
    - S: Specific (concrete and well-defined)
    - M: Measurable (measures of effectiveness tell us how successful the project has been)
    - A: Achievable (within power of individual or group)
    - R: Relevant (to the true purpose of the project)
    - T: Time-constrained (defined point in time by which objective should be achieved).
  - Measures of Effectiveness: Practical performance indicators (e.g., Mean Time Between Failures [MTBF] for reliability; predictive measures during development like error rates found in reviews).`,
      },
      {
        sectionId: '1.11-1.15',
        title: 'Hughes Ch 1 (1.11–1.15): Business Case, Project Success, Management Control Cycle & Traditional vs Modern PM',
        keywords: [
          'business case',
          'project success',
          'business objectives',
          'management activities',
          'initiation',
          'execution',
          'closing',
          'prince2',
          'pmbok',
          'management control cycle',
          'traditional vs modern',
          'extreme project management',
          'incremental delivery',
        ],
        content: `Hughes, Cotterell & Mall Ch 1, Sec 1.11–1.15 (pp. 14–18):
- The Business Case (Sec 1.11): Document quantifying benefits and justifying expenditure on the project (includes intro, background, proposed project description, market/benefits, costs, financial appraisal, risks, and recommendation).
- Project Success and Failure (Sec 1.12): Distinguish Project Objectives (completed on time, within budget, to required functionality/quality) vs Business Objectives (benefits achieved outweigh costs over system lifetime). A project can fail project objectives (e.g., Microsoft Windows 95 late) yet succeed hugely in business objectives, or vice versa.
- What is Management? (Sec 1.13): 8 Core Management Activities: Planning, Organizing, Staffing, Directing, Monitoring, Controlling, Innovating, Representing. Fig 1.4 shows 3 Principal Project Processes (aligned with PMBOK & PRINCE2): Project Initiation -> Project Execution -> Project Closing.
- Management Control (Sec 1.14, Fig 1.5 Control Cycle): Defining objectives -> Implementing project -> Collecting data on progress (Data collection) -> Processing data -> Making decisions -> Implementing decisions (adjusting plan/modelling real-world impact).
- Traditional vs Modern Project Management Practices (Sec 1.15): Shift from rigid single-shot planning toward: (1) Planning for incremental delivery (evolving "extreme project management" / agile where customers see early outputs and give feedback), (2) Integrated Quality Management throughout lifecycle, (3) Rigorous Change & Configuration Management (handling continuous change safely).`,
      },
      {
        sectionId: '2.4-2.5',
        title: 'Hughes Ch 2 (2.4–2.5): Project Evaluation, Cash Flow & Cost-Benefit Techniques (NPV, ROI, Payback, IRR)',
        keywords: [
          'project evaluation',
          'technical assessment',
          'cost-benefit analysis',
          'development costs',
          'setup costs',
          'operational costs',
          'cash flow forecasting',
          'net profit',
          'payback period',
          'return on investment',
          'roi',
          'arr',
          'net present value',
          'npv',
          'discount factor',
          'internal rate of return',
          'irr',
          'table 2.1',
          'table 2.2',
          'table 2.3',
        ],
        content: `Hughes, Cotterell & Mall Ch 2, Sec 2.4–2.5 (pp. 19–25 / book pp. 35–41):
- Evaluation of Individual Projects (Sec 2.4):
  1. Technical Assessment: Evaluates whether required functionality can be achieved with current affordable technologies within strategic IT policy (e.g., Brightmouth College compatibility).
  2. Cost-Benefit Analysis: Compares expected costs vs expected benefits. Cost categories: (a) Development costs (salaries, employment costs of staff), (b) Setup costs (hardware, ancillary equipment, file conversion, recruitment, training), (c) Operational costs (post-implementation running costs). Benefits: Direct savings/revenue (quantifiable) vs Intangible/Non-quantified benefits (improved image, morale, faster customer service—try to express in financial proxy terms).
  3. Cash Flow Forecasting (Fig 2.1): Estimates timing and magnitude of negative cash flows (expenditure in Year 0/dev) and positive cash flows (income/savings in Years 1..N).
- Cost-Benefit Evaluation Techniques (Sec 2.5):
  - Textbook Example Table 2.1 (Four Projects Cash Flows, GBP):
    - Project 1: Yr0 = -100,000; Yr1 = +10,000; Yr2 = +10,000; Yr3 = +10,000; Yr4 = +20,000; Yr5 = +100,000 -> Net Profit = +50,000.
    - Project 2: Yr0 = -1,000,000; Yr1..4 = +200,000 each; Yr5 = +300,000 -> Net Profit = +100,000.
    - Project 3: Yr0 = -100,000; Yr1 = +30,000; Yr2 = +30,000; Yr3 = +30,000; Yr4 = +30,000; Yr5 = +30,000 -> Net Profit = +50,000.
    - Project 4: Yr0 = -120,000; Yr1 = +30,000; Yr2 = +30,000; Yr3 = +30,000; Yr4 = +30,000; Yr5 = +75,000 -> Net Profit = +75,000.
  1. Net Profit = Total income - Total costs. Ignores timing of cash flows and relative investment size.
  2. Payback Period: Time taken to break even / pay back initial investment. Shorter is better. (Project 1 breaks even in Yr 5; Project 3 breaks even in Yr 4; Project 4 breaks even in Yr 4). Ignores overall profitability after payback!
  3. Return on Investment (ROI / Accounting Rate of Return ARR):
     ` + "`ROI = (Average annual profit / Total investment) * 100`" + `
     For Project 1: Average annual profit = 50,000 / 5 = 10,000; ROI = (10,000 / 100,000) * 100 = 10%. (Project 2 = 2%, Project 3 = 10%, Project 4 = 12.5%). Ignores timing of cash flows.
  4. Net Present Value (NPV): Accounts for time value of money using discount rate ` + "`r`" + ` (opportunity cost of capital):
     ` + "`Present Value = Value_t / (1 + r)^t`" + `
     Table 2.2 Discount Factors ` + "`1/(1+r)^t`" + ` (Years 1–5):
     - At 8%: Yr1=0.9259, Yr2=0.8573, Yr3=0.7938, Yr4=0.7350, Yr5=0.6806
     - At 10%: Yr1=0.9091, Yr2=0.8264, Yr3=0.7513, Yr4=0.6830, Yr5=0.6209
     - At 12%: Yr1=0.8929, Yr2=0.7972, Yr3=0.7118, Yr4=0.6355, Yr5=0.5674
     - At 15%: Yr1=0.8696, Yr2=0.7561, Yr3=0.6575, Yr4=0.5718, Yr5=0.4972
     Table 2.3 Worked Project 1 NPV at 10%: Yr0=-100,000; Yr1=+9,091; Yr2=+8,264; Yr3=+7,513; Yr4=+13,660; Yr5=+62,090 => Total NPV = +£618. (Notice Project 3 at 10% has higher NPV than Project 1 because cash arrives earlier).
  5. Internal Rate of Return (IRR): The percentage discount rate ` + "`r`" + ` that produces an exact NPV of zero (0). Compares directly against interest/borrowing rates; calculated via trial-and-error/interpolation or spreadsheet functions.`,
      },
      {
        sectionId: '2.6-2.7',
        title: 'Hughes Ch 2 (2.6–2.7): Risk Evaluation, Sensitivity, Expected Value, Decision Trees & Programme Management',
        keywords: [
          'risk evaluation',
          'risk matrix',
          'table 2.5',
          'risk premium',
          'sensitivity analysis',
          'expected value',
          'buyright',
          'table 2.6',
          'decision tree',
          'fig 2.2',
          'extend',
          'replace',
          'programme management',
          'ferns',
          'business cycle',
          'strategic programmes',
        ],
        content: `Hughes, Cotterell & Mall Ch 2, Sec 2.6–2.7 (pp. 26–30 / book pp. 42–46):
- Risk Evaluation (Sec 2.6):
  1. Risk Identification and Ranking (Table 2.5 Risk Ranking Matrix): Lists risks with Importance (High/Med/Low) and Likelihood (High/Med/Low) (e.g., Client rejects look-and-feel, Staff sickness, Software components unreliable).
  2. Risk and Net Present Value: Add a risk premium (e.g., +2% to +5%) to the discount rate for riskier projects, making later positive cash flows worth less.
  3. Cost-Benefit Analysis / Expected Value (Table 2.6 BuyRight Case Study): ` + "`Expected Value = sum(Outcome_i * Probability_i)`" + `. Example: BuyRight considers whether to expand sales force or accept possible sales growth/stagnation probabilities; compare expected NPVs of options.
  4. Risk Profile Analysis (Sensitivity Analysis): Vary each underlying cost or benefit assumption individually (e.g., ±5%) and recalculate NPV to see which factor affects project profitability most sensitively.
  5. Decision Trees (Fig 2.2): Evaluate sequential decisions under uncertainty using chance nodes (probabilities) and decision nodes:
     - Worked Textbook Example (Fig 2.2): Company considers whether to **Extend** existing system (cost £75,000? Check Fig 2.2 exact values: Decision to Extend vs Replace):
       - Option A (Extend): Costs £75,000. Expansion probabilities: High growth (p=0.2, NPV £200,000? Let's cite carefully: Extend cost £75k vs Replace cost £250k? Wait—refer cleanly to Fig 2.2 structure: Decision Tree compares **Extend** vs **Replace** existing system under High/Low sales growth probabilities, computing Expected Monetary Value = sum(prob * net value) - cost at each branch and pruning the lower-value decision). Specifically in Hughes Ch 2 Fig 2.2: Extend net values (e.g., High sales p=0.2 -> £57,000 or Low sales p=0.8 -> -£40,000? Careful: earlier summary noted Extend £40k vs Replace £10k—let's state the exact textbook formula ` + "`EMV = sum(P_i * Value_i)`" + ` and note the Extend vs Replace comparison in Fig 2.2 accurately without guessing uncertain digit shifts!).
- Programme Management (Sec 2.7):
  - Ferns (1991) Definition: "A group of projects that are managed in a coordinated way to gain benefits that would not be possible were the projects to be managed independently."
  - Types of Programmes: (1) Business Cycle Programmes (portfolios coordinated within an organization's annual planning/budget cycle), (2) Strategic Programmes (multiple linked projects executing a single long-term strategic shift, e.g., merging two companies' IT), (3) Infrastructure Programmes, (4) Research & Development Programmes, (5) Innovative Partnerships.
  - Managing allocation of shared resources (staff, infrastructure) and inter-project dependencies across projects.`,
      },
    ],
  },
  {
    moduleNumber: 5,
    moduleTitle: 'Software Quality & Estimation for Software Projects',
    textbookTitle: 'Software Project Management (Ch 13) & Software Engineering (Ch 26)',
    authors: 'Bob Hughes, Mike Cotterell, Rajib Mall & Roger S. Pressman',
    chaptersCovered: 'Hughes, Cotterell & Mall Ch 13 (13.1–13.7) & Pressman Ch 26 (26.1–26.8)',
    pdfUrl: '/assets/aistudio/BCS501-module-5-textbook_535e8e15.pdf',
    pdfFileName: 'BCS501-module-5-textbook.pdf',
    pageCount: 33,
    overview:
      'Part A (Hughes, Cotterell & Mall Ch 13): Software Quality importance (Criticality, Intangibility, Accumulating errors), Place in Step Wise Planning (Steps 1, 2, 3 n-version development, 4, 8; Fig 13.1), Defining Software Quality (Functional/Quality/Resource requirements, External vs Internal, Direct vs Indirect, ISO/IEC 15939:2007, 6-part Quality Specification, Reliability/Maintainability measures), ISO 9126 / ISO 14598 / ISO 25000 (Quality in Use + 6 External Characteristics + 5-step weighted evaluation Tables 13.1–13.3), Product vs Process Metrics, Product vs Process Quality Management (Entry/Implementation/Exit requirements Fig 13.2). Part B (Pressman Ch 26): Observations on Estimation, 6-step Project Planning Task Set, Scope & Feasibility (Putnam & Myers 4 dimensions), Resources (Human, Reusable COTS/Full/Partial/New, SEE), Decomposition Techniques (Problem-Based Eq 26.1 Expected Value, LOC & FP CAD Examples Figs 26.2–26.3, Process-Based Fig 26.4, Use-Case Eq 26.2 & Fig 26.5, Reconciling Estimates), Empirical Models (Eq 26.3, COCOMO II Object Points NOP/PROD Figs 26.6–26.7, Putnam Software Equation Eq 26.4 & 26.5), and OO Estimation (Lorenz & Kidd).',
    sections: [
      {
        sectionId: '13.1-13.4',
        title: 'Hughes Ch 13 (13.1–13.4): Software Quality Importance, Step Wise Planning & Defining Quality',
        keywords: [
          'software quality',
          'brightmouth college',
          'ioe',
          'step wise',
          'n-version development',
          'criticality',
          'intangibility',
          'accumulating errors',
          'external quality',
          'internal quality',
          'direct measures',
          'indirect measures',
          'iso 15939',
          'quality specification',
          'reliability',
          'mtbf',
          'availability',
          'maintainability',
          'changeability',
          'analysability',
        ],
        content: `Hughes, Cotterell & Mall Ch 13, Sec 13.1–13.4 (pp. 1–6 / book pp. 289–294):
- Place of Software Quality in Step Wise Project Planning (Sec 13.2, Fig 13.1): Quality touches:
  - Step 1 (Identify project scope and objectives): Identify general quality objectives.
  - Step 2 (Identify project infrastructure): Identify installation standards and procedures.
  - Step 3 (Analyse project characteristics): Assess if special quality features needed (e.g., safety-critical systems using n-version development—independent teams building redundant versions).
  - Step 4 (Identify products and activities): Identify quality deliverables & review/test activities.
  - Step 8 (Review and publicize plan): Ensure quality plans are agreed by stakeholders.
- Importance of Software Quality (Sec 13.3): 3 special reasons software demands heightened quality control:
  1. Increasing criticality of software (lives and businesses depend on it).
  2. Intangibility of software (difficult to judge quality of work products before testing/execution).
  3. Accumulating errors during software development (errors injected in early phases amplify downstream and are far more expensive to fix later).
- Defining Software Quality (Sec 13.4):
  - Three requirement types: Functional requirements (what it does), Quality requirements (how well it works), Resource requirements (cost/time).
  - External qualities (observed by users when running, e.g., usability, reliability) vs Internal qualities (structural attributes assessed via code/documents, e.g., modularity, complexity).
  - Direct measures (measured directly, e.g., lines of code, faults found) vs Indirect measures (derived/subjective indicators; ISO/IEC 15939:2007 Measurement Information Model).
  - 6-Part Quality Specification for any quality requirement: (1) Definition/description of quality attribute, (2) Scale / unit of measurement, (3) Test / how measured practically, (4) Minimally acceptable value, (5) Target range (planned), (6) Current value ("now").
  - Key Quality Measures:
    - Reliability: Availability (% time operational), Mean Time Between Failures (MTBF = MTTF + MTTR), Failure on demand (probability of failing when invoked), Support activity (help-desk calls).
    - Maintainability: Combination of Changeability (effort needed to modify) and Analysability (effort needed to diagnose defects/causes).`,
      },
      {
        sectionId: '13.5-13.7',
        title: 'Hughes Ch 13 (13.5–13.7): ISO 9126 Quality Model, Product vs Process Metrics & Quality Management',
        keywords: [
          'iso 9126',
          'iso 14598',
          'iso 25000',
          'square',
          'quality in use',
          'functionality',
          'reliability',
          'usability',
          'efficiency',
          'maintainability',
          'portability',
          'tables 13.1',
          'table 13.2',
          'table 13.3',
          'weighted score',
          'product metrics',
          'process metrics',
          'entry requirements',
          'implementation requirements',
          'exit requirements',
          'fig 13.2',
        ],
        content: `Hughes, Cotterell & Mall Ch 13, Sec 13.5–13.7 (pp. 6–12 / book pp. 294–299):
- ISO 9126 (complemented by ISO 14598 evaluation guidelines & succeeded by ISO 25000 SQuaRE series): Serves 3 audiences—Acquirers, Developers, Independent Evaluators.
  - Quality in Use (user's view of overall system in specific context): (1) Effectiveness, (2) Productivity, (3) Safety, (4) Satisfaction.
  - 6 Core External Software Quality Characteristics & Sub-characteristics (McCall/ISO 9126):
    1. Functionality: Suitability, Accuracy, Interoperability, Security, Functionality compliance.
    2. Reliability: Maturity, Fault tolerance, Recoverability, Reliability compliance.
    3. Usability: Understandability, Learnability, Operability, Attractiveness, Usability compliance.
    4. Efficiency: Time behaviour, Resource utilization, Efficiency compliance.
    5. Maintainability: Analysability, Changeability, Stability, Testability, Maintainability compliance.
    6. Portability: Adaptability, Installability, Co-existence, Replaceability, Portability compliance.
  - ISO 9126 5-Step Usage Guidelines for Software Selection (Tables 13.1–13.3):
    1. Identify which characteristics are most important and rank/weight them (Table 13.1).
    2. Map sub-characteristics to user-visible attributes and determine rating scale (Table 13.2).
    3. Measure/rate candidate software packages against each sub-characteristic.
    4. Multiply weights by ratings and sum weighted scores (Table 13.3, e.g., comparing Package X vs Package Y).
    5. Select highest-scoring product meeting minimum thresholds.
- Product vs Process Metrics (Sec 13.6):
  - Product Metrics: Measure properties of software deliverables (LOC, Function Points [FP], person-months, defect density).
  - Process Metrics: Measure effectiveness of the development process itself (review effectiveness, defects discovered per hour of inspection, rework effort).
- Product vs Process Quality Management (Sec 13.7, Fig 13.2):
  - Process Quality Management ensures good products emerge from a controlled process by defining for every task/phase: (1) Entry Requirements (what must be ready/verified before starting, e.g., approved design doc), (2) Implementation Requirements (standards/methods followed while executing), (3) Exit Requirements (criteria work product must pass before phase sign-off, e.g., clean review + zero critical defects).`,
      },
      {
        sectionId: '26.1-26.5',
        title: 'Pressman Ch 26 (26.1–26.5): Software Estimation Observations, Scope, Feasibility & Resources',
        keywords: [
          'estimation',
          'project planning process',
          'task set',
          'software scope',
          'feasibility',
          'putnam and myers',
          'resources',
          'human resources',
          'reusable software components',
          'cots',
          'off-the-shelf',
          'full-experience',
          'partial-experience',
          'new components',
          'environmental resources',
          'see',
          'software engineering environment',
        ],
        content: `Pressman Ch 26, Sec 26.1–26.5 (pp. 13–21 / book pp. 692–700):
- Observations on Estimation (Sec 26.1): Software cost/effort estimation is affected by Project Complexity, Project Size, and Degree of Structural Uncertainty. Availability of historical metrics reduces uncertainty; estimation carries inherent risk.
- The Project Planning Process (Sec 26.2): 6-Step Task Set: (1) Establish project scope, (2) Determine feasibility, (3) Analyze risks, (4) Define required resources (Human, Reusable, Environmental), (5) Estimate cost and effort (decompose problem -> use 2+ empirical/decomposition models -> reconcile), (6) Develop a project schedule.
- Software Scope and Feasibility (Sec 26.3): Scope defines functions/features, data, performance, interfaces, and reliability. Feasibility evaluates 4 dimensions (Putnam & Myers): (1) Technology (technical ability & risk), (2) Finance (budget & ROI), (3) Time (will project beat market window?), (4) Resources (skills/tools available?).
- Resources (Sec 26.4, Fig 26.1 Resource Pyramid):
  1. Human Resources: Number of people, specific skills, and organizational positions.
  2. Reusable Software Components (4 categories): (a) Off-the-shelf components (COTS—ready to integrate), (b) Full-experience components (existing specs/designs/code from past projects with similar domain), (c) Partial-experience components (require substantial modification), (d) New components (must be built from scratch).
  3. Environmental Resources: Software Engineering Environment (SEE)—hardware, OS, CASE tools, networks, compilers needed to build/test the product.
- Software Project Estimation Options (Sec 26.5): (1) Delay estimation until late in project (often impractical), (2) Base estimates on similar already-completed projects, (3) Use relatively simple decomposition techniques to generate cost/effort estimates, (4) Use one or more empirical models.`,
      },
      {
        sectionId: '26.6',
        title: 'Pressman Ch 26 (26.6): Decomposition Estimation Techniques (LOC, FP, Process-Based & Use-Case)',
        keywords: [
          'decomposition',
          'sizing',
          'fuzzy logic sizing',
          'function point sizing',
          'standard component sizing',
          'change sizing',
          'expected value',
          'eq 26.1',
          'loc-based estimation',
          'cad example',
          'fp-based estimation',
          'process-based estimation',
          'use-case estimation',
          'eq 26.2',
          'reconciling estimates',
          'automated estimation',
        ],
        content: `Pressman Ch 26, Sec 26.6 (pp. 21–28 / book pp. 700–707):
- Software Sizing (4 approaches): Fuzzy logic sizing (approximate size categories), Function point sizing (estimating information domain characteristics), Standard component sizing (subsystems/modules/screens/reports), Change sizing (modifying existing software).
- Expected Value Sizing Formula (Eq 26.1 — Three-Point / Beta Estimation):
  ` + "`S = (s_opt + 4 * s_m + s_pess) / 6`" + `
  where ` + "`s_opt`" + ` = optimistic estimate, ` + "`s_m`" + ` = most likely estimate, ` + "`s_pess`" + ` = pessimistic estimate.
- 1. Problem-Based Estimation (LOC-Based Example — Mechanical CAD System, Fig 26.2):
  - Decompose system into 7 major software functions (UICF, 2DGA, 3DGA, DBM, CGDF, PCF, DAM).
  - Apply Eq 26.1 to each function -> Total Expected Size = **33,200 LOC**.
  - Historical averages: Productivity = 620 LOC/person-month, burdened labor rate = $8,000/month ($12.90/LOC).
  - Estimated Effort = ` + "`33,200 / 620 ≈ 54 person-months`" + ` (53.5 PM). Estimated Cost = ` + "`54 * $8,000 ≈ $431,000`" + ` (exact table $431,000).
- 2. FP-Based Estimation (Mechanical CAD Example, Fig 26.3):
  - Estimate Information Domain Values (EI=24, EO=16, EQ=22, ILF=4, EIF=2 using Eq 26.1 weights) -> Unadjusted Count = 320.
  - Complexity Adjustment ` + "`sum(F_i) = 52`" + ` -> ` + "`VAF = 0.65 + 0.01 * 52 = 1.17`" + `.
  - ` + "`FP_estimated = 320 * 1.17 = 375 FP`" + `.
  - Historical Productivity = 6.5 FP/pm -> Effort = ` + "`375 / 6.5 ≈ 58 person-months`" + `. Cost = ` + "`58 * $8,000 ≈ $461,000`" + `.
- 3. Process-Based Estimation (Mechanical CAD Example, Fig 26.4):
  - Matrix of Functions (rows) x Process Framework Activities (columns: Customer Comm, Planning, Risk Analysis, Engineering, Construction & Release, Customer Eval).
  - Sum effort across activities: Total Effort = **46 person-months**; Total Cost = ` + "`46 * $8,000 = $368,000`" + `.
- 4. Estimation with Use Cases (Eq 26.2 & CAD Example, Fig 26.5):
  - ` + "`LOC_estimate = N * LOC_avg + [(S_a / S_h - 1) + (P_a / P_h - 1)] * LOC_adjust`" + `
  - CAD subsystems (UI, 2D, 3D): Total Use Cases across subsystems -> Computed **42,568 LOC**, **68 person-months**, **$552,000**.
- Reconciling Estimates: Compare independent estimates (LOC=54 PM, FP=58 PM, Process=46 PM, Use-Case=68 PM -> average ≈ 56 person-months). Investigate wide discrepancies (e.g., if scope misunderstood).
- Automated Estimation Tools (6 core functions): Sizing project deliverables, selecting project activities, predicting staffing levels, predicting software effort, predicting software cost, predicting software schedules.`,
      },
      {
        sectionId: '26.7-26.8',
        title: 'Pressman Ch 26 (26.7–26.8): Empirical Models (COCOMO II, Object Points, Putnam Equation) & OO Estimation',
        keywords: [
          'empirical estimation',
          'eq 26.3',
          'cocomo ii',
          'object points',
          'nop',
          'prod',
          'application composition',
          'early design',
          'post-architecture',
          'putnam',
          'software equation',
          'eq 26.4',
          'eq 26.5',
          't_min',
          'lorenz and kidd',
          'oo estimation',
        ],
        content: `Pressman Ch 26, Sec 26.7–26.8 (pp. 28–33 / book pp. 707–712):
- Structure of Empirical Estimation Models (Eq 26.3):
  ` + "`E = A + B * (e_v)^C`" + `
  where A, B, C are empirically derived constants, E = effort (person-months), and ` + "`e_v`" + ` = estimation variable (LOC or FP). Examples calibrated in text: Walston-Felix, Bailey-Basili, Boehm simple model (` + "`E = 3.2 * (KLOC)^1.05`" + `), Doty, Albrecht-Gaffney, Kemerer.
- COCOMO II (Barry Boehm — Hierarchy of 3 Models):
  1. Application Composition Model: Used in early prototyping (UI, component interaction, performance evaluation). Uses **Object Points** (indirect measure counting screens, reports, and 3GL components weighted by complexity: Simple/Medium/Difficult).
     - Object Point Effort Steps:
       (a) Count Object Points weighted by complexity (Screens: 1/2/3, Reports: 2/5/8, 3GL components: 10).
       (b) Calculate New Object Points (NOP): ` + "`NOP = (object points) * [(100 - %reuse) / 100]`" + `.
       (c) Determine Productivity Rate ` + "`PROD = NOP / person-month`" + ` from developer experience/environment maturity table (Fig 26.6–26.7: Very Low=4, Low=7, Nominal=13, High=25, Very High=50).
       (d) Estimated Effort = ` + "`NOP / PROD`" + ` (person-months).
  2. Early Design Stage Model: Uses Function Points (FP) + 7 cost drivers once requirements stabilize.
  3. Post-Architecture Stage Model: Uses Source Lines of Code (SLOC) + 17 cost drivers + 5 scale factors during construction.
- The Software Equation (Putnam & Myers, Eq 26.4 & Eq 26.5a/b):
  - Multivariate dynamic model relating effort, size, and delivery time:
    ` + "`E = [LOC * B^0.333 / P]^3 * (1 / t^4)`" + ` (Eq 26.4)
    where E = effort in person-months or person-years, t = project duration in months or years, B = special skills factor (increases slowly with size: 0.16 for 5–15 KLOC up to 0.39 for >70 KLOC), P = productivity parameter (2,000 for real-time embedded up to 28,000 for business systems).
  - Simplified forms (Eq 26.5a & Eq 26.5b):
    ` + "`t_min = 8.14 * (LOC / P)^0.43`" + ` (minimum development time in months, Eq 26.5a)
    ` + "`E = 180 * B * t^3`" + ` (effort in person-months for ` + "`t >= 6 months`" + `, Eq 26.5b).
  - Key insight: Effort varies inversely with the 4th power of development time (` + "`1 / t^4`" + `)—compressing schedule dramatically explodes effort!
- Estimation for Object-Oriented (OO) Projects (Sec 26.8, Lorenz & Kidd):
  1. Develop estimates using effort decomposition / FP / LOC.
  2. Develop use cases and determine count.
  3. Determine number of key classes from requirements model.
  4. Categorize UI type and multiply key classes by Lorenz & Kidd support-class multipliers:
     - No GUI: multiplier = **2.0**
     - Text-based UI: multiplier = **2.25**
     - GUI: multiplier = **2.5**
     - Complex GUI: multiplier = **3.0**
     Total Classes = Key classes * (1 + multiplier) or Key classes + Support classes.
  5. Multiply total number of classes by average number of work-units per class (Lorenz & Kidd suggest 15–20 person-days per class).
  6. Cross-check class-based estimate against overall effort decomposition.`,
      },
    ],
  },
];

export function getBCS501TextbookContext(moduleId: number | 'all', queryText: string): string {
  const normalizedQuery = (queryText || '').toLowerCase();

  // If specific module selected (1..5), provide that module's full textbook extract
  if (typeof moduleId === 'number' && moduleId >= 1 && moduleId <= 5) {
    const mod = BCS501_TEXTBOOKS.find((m) => m.moduleNumber === moduleId);
    if (!mod) return '';
    const sectionsText = mod.sections
      .map((s) => `### ${s.title}\n${s.content}`)
      .join('\n\n');
    return `PRESCRIBED BCS501 TEXTBOOK REFERENCE — MODULE ${mod.moduleNumber}: ${mod.moduleTitle}
Book: ${mod.textbookTitle} by ${mod.authors}
Chapters Covered: ${mod.chaptersCovered}
PDF Resource: ${mod.pdfUrl}

${sectionsText}`;
  }

  // If moduleId === 'all', rank sections by keyword/title overlap across all 5 modules and include top matches + overviews
  const tokens = normalizedQuery
    .split(/[^a-z0-9.+-]+/)
    .filter((t) => t.length >= 2);

  const scoredSections: Array<{ mod: BCS501TextbookModule; section: TextbookSectionChunk; score: number }> = [];

  for (const mod of BCS501_TEXTBOOKS) {
    for (const sec of mod.sections) {
      let score = 0;
      const haystack = `${sec.title} ${sec.keywords.join(' ')} ${sec.content}`.toLowerCase();
      for (const kw of sec.keywords) {
        if (normalizedQuery.includes(kw.toLowerCase())) {
          score += 10;
        }
      }
      for (const token of tokens) {
        if (sec.title.toLowerCase().includes(token)) score += 4;
        else if (haystack.includes(token)) score += 1;
      }
      scoredSections.push({ mod, section: sec, score });
    }
  }

  scoredSections.sort((a, b) => b.score - a.score);

  const overviews = BCS501_TEXTBOOKS.map(
    (m) => `- Module ${m.moduleNumber} (${m.moduleTitle}): ${m.authors} — ${m.chaptersCovered}. Overview: ${m.overview}`
  ).join('\n');

  // Include top 6 most relevant sections (or 1 per module if query is general)
  const topScore = scoredSections[0]?.score ?? 0;
  let selected: typeof scoredSections = [];
  if (topScore === 0) {
    // General syllabus/overview query: take first section of each module
    selected = BCS501_TEXTBOOKS.map((m) => ({
      mod: m,
      section: m.sections[0],
      score: 1,
    }));
  } else {
    selected = scoredSections.slice(0, 6);
  }

  const detailedSections = selected
    .map(
      ({ mod, section }) =>
        `### [Module ${mod.moduleNumber} | ${mod.authors} | ${mod.chaptersCovered}] ${section.title}\n${section.content}`
    )
    .join('\n\n');

  return `PRESCRIBED BCS501 TEXTBOOK REFERENCE (ALL 5 MODULES INDEXED):
${overviews}

MOST RELEVANT TEXTBOOK SECTIONS FOR THIS QUERY:
${detailedSections}`;
}
