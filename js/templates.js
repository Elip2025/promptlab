/* Templates and field ideas. All content is fictional. */
const CONSTRAINTS = [
  'Keep it under 200 words',
  'Use plain language',
  "Don't invent facts or figures",
  'Ask me if anything is unclear',
  'Explain your reasoning briefly',
];
const FORMATS = ['Bullet points', 'Short paragraphs', 'Table', 'Step-by-step list', 'Email draft'];
/* Template areas (filter chips) and the ids shown under "Popular". */
const AREAS = {
  popular: 'Popular',
  all: 'All',
  pm: 'Project management',
  po: 'Product Owner',
  ba: 'Business analysis',
  acc: 'Accounting',
  product: 'Product',
  ux: 'UX research',
  agile: 'Agile',
  everyday: 'Everyday',
  learning: 'Learning',
};
const POPULAR = ['sum', 'mail', 'pm-status', 'po-no', 'ba-elicit', 'acc-variance'];
const ICON = {
  sum: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  plan: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h3M8 18h6"/>',
  explain: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  blank: '<path d="M12 5v14M5 12h14"/>',
  stories: '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
  prio: '<path d="M3 3v18h18"/><path d="M7 16h4M7 11h8M7 6h12"/>',
  interview: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  feedback:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/>',
  pm: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h6M10 13h7M8 17h4"/>',
  po: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  acc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h8"/>',
  ba: '<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M6.5 9v4h11v2"/>',
  product: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  ux: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  agile: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  everyday: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 13h3M8 16h6"/>',
  learning: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  retro: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
};
// Field ideas per template. Role ideas replace the field; objective and context ideas are added to it.
const IDEAS = {
  sum: {
    role: ['an experienced business analyst', 'a neutral editor', 'an expert in the topic'],
    objective: ['Pull out the three main points', 'List the decisions and open questions'],
    context: [
      'Readers are new to the topic.',
      'Focus on risks and decisions needed.',
      'I need this for a meeting tomorrow.',
      '[Paste the text here]',
    ],
  },
  mail: {
    role: ['a diplomatic project manager', 'a friendly communications coach', 'a senior colleague who writes clearly'],
    objective: ['Follow up politely on an unanswered request', 'Say no to a request without damaging the relationship'],
    context: [
      'The recipient is my manager.',
      'The recipient is an external client.',
      'Tone: warm but direct.',
      'The deadline is Friday.',
    ],
  },
  plan: {
    role: ['an experienced workshop facilitator', 'a learning designer', 'an agile coach'],
    objective: ['Add an energiser and a closing reflection', 'Suggest a 30-minute online version'],
    context: [
      'The session is online.',
      'Participants are beginners.',
      'Goal: hands-on practice, not theory.',
      'Group size: 10 to 20 people.',
    ],
  },
  explain: {
    role: ['a patient teacher who avoids jargon', 'a senior engineer who mentors juniors', 'a science journalist'],
    objective: ['Compare it with a related idea', 'Give a five-question quiz to check understanding'],
    context: [
      'The reader has no technical background.',
      'Use an example from everyday work.',
      'The reader is a student preparing for an exam.',
    ],
  },
  pm: {
    role: ['a senior project manager', 'a PMO lead', 'a programme director'],
    objective: ['Draft a RACI matrix for …', 'Prepare an agenda for the steering committee about …'],
    context: [
      'The sponsor cares most about …',
      'The deadline cannot move because …',
      'The team has … people and … budget left.',
    ],
  },
  po: {
    role: ['an experienced Product Owner', 'a product coach', 'a Scrum Master who supports the Product Owner'],
    objective: ['Write acceptance criteria for …', 'Prepare questions for backlog refinement about …'],
    context: ['Our product goal is …', 'Our users are …', 'The team velocity is about … points per sprint.'],
  },
  acc: {
    role: ['a financial controller', 'a management accountant', 'an auditor who checks for errors'],
    objective: ['Write a checklist for …', 'Explain the accounting treatment of …'],
    context: ['Use fictional figures only.', 'Readers have no finance background.', 'The deadline is …'],
  },
  ba: {
    role: ['a senior business analyst', 'a process improvement consultant', 'a requirements engineer'],
    objective: ['Write user stories for …', 'Create a glossary of terms for …'],
    context: [
      'Stakeholders include …',
      'The current process takes … days.',
      'Constraints: budget, regulation, existing systems.',
    ],
  },
  product: {
    role: ['an experienced product manager', 'a product discovery coach', 'a head of product'],
    objective: ['Write a one-page product brief for …', 'Compare two options for …'],
    context: ['Our users are …', 'Our goal this quarter is …', 'What we know from data so far: …'],
  },
  ux: {
    role: ['a senior UX researcher', 'a research operations specialist', 'a UX designer who runs usability tests'],
    objective: ['Write a usability test script for …', 'Create a research plan for …'],
    context: ['Participants are …', 'We have … weeks and … budget.', 'The decision this research should inform is …'],
  },
  agile: {
    role: ['an experienced Scrum Master', 'an agile coach', 'a delivery lead'],
    objective: ['Plan a workshop to improve …', 'Suggest an agenda for sprint planning about …'],
    context: ['The team has … people and works in … -week sprints.', 'The main problem is …', 'We already tried …'],
  },
  everyday: {
    role: ['a calm executive assistant', 'a clear business writer', 'a supportive team coach'],
    objective: ['Rewrite this to sound …', 'Make a to-do list for …'],
    context: ['The reader is …', 'The tone should be …', 'The deadline is …'],
  },
  learning: {
    role: ['a patient tutor', 'a learning coach', 'an expert who explains with examples'],
    objective: ['Explain … step by step', 'Create flashcards about …'],
    context: ['My current level is …', 'I have … minutes a day.', 'I learn best by …'],
  },
  any: {
    role: ['an experienced product manager', 'a UX researcher', 'a patient teacher', 'a critical reviewer'],
    objective: [
      'Summarise …',
      'Draft …',
      'Brainstorm 10 ideas for …',
      'Compare … and …',
      'Review … and suggest improvements',
    ],
    context: ['The audience is …', 'The goal is …', 'What I have tried so far: …', '[Paste source material here]'],
  },
};
const CORE_TEMPLATES = [
  {
    id: 'sum',
    area: 'everyday',
    name: 'Summarise a document',
    desc: 'Turn a long text into the points that matter.',
    vague: 'Summarise this report.',
    role: 'an experienced business analyst',
    objective: 'Summarise the report below so a busy manager can decide whether to read it in full.',
    context:
      'The report is a 12-page quarterly update on the launch of a fictional budgeting app, "Pennywise". Readers are team leads who have about five minutes. [Paste the report here]',
    constraints: ['Keep it under 200 words', "Don't invent facts or figures"],
    custom: 'End with one recommended next step',
    format: 'Bullet points',
  },
  {
    id: 'mail',
    area: 'everyday',
    name: 'Write a clear email',
    desc: 'Ask for something specific, politely and briefly.',
    vague: 'Write an email asking for feedback.',
    role: 'a friendly, concise communications coach',
    objective: 'Draft an email asking three colleagues for feedback on a new onboarding checklist by Friday.',
    context:
      'I lead a small fictional product team. The checklist is a one-page document for new joiners. Colleagues are busy, so the ask must be easy to answer.',
    constraints: ['Use plain language', 'Keep it under 200 words'],
    custom: 'Include a clear subject line',
    format: 'Email draft',
  },
  {
    id: 'plan',
    area: 'learning',
    name: 'Plan a workshop',
    desc: 'Get a timed agenda for a session you run.',
    vague: 'Make a workshop agenda about AI.',
    role: 'an experienced workshop facilitator',
    objective: 'Create a 90-minute agenda for an introductory workshop on using AI tools at work.',
    context:
      'Participants are 15 non-technical colleagues with little AI experience. The goal is confidence, not expertise. The room has a screen and sticky notes.',
    constraints: ['Use plain language', 'Explain your reasoning briefly'],
    custom: 'Include at least two hands-on activities\nAdd timings for each block',
    format: 'Table',
  },
  {
    id: 'explain',
    area: 'learning',
    name: 'Explain a concept',
    desc: 'Make a technical idea clear for a newcomer.',
    vague: 'Explain RAG.',
    role: 'a patient teacher who avoids jargon',
    objective: 'Explain what retrieval-augmented generation (RAG) is and why teams use it.',
    context: 'The reader is a project manager with no technical background who keeps hearing the term in meetings.',
    constraints: ['Use plain language', 'Ask me if anything is unclear'],
    custom: 'Use one everyday analogy',
    format: 'Short paragraphs',
  },
  {
    id: 'stories',
    area: 'product',
    name: 'Write user stories',
    desc: 'Turn a feature idea into stories with acceptance criteria.',
    vague: 'Write user stories for this feature.',
    role: 'an experienced product owner',
    objective:
      'Write user stories with acceptance criteria for a "save for later" feature in a fictional shopping app.',
    context:
      'Shoppers want to keep items without buying them now. The team works in two-week sprints, so each story must fit in one sprint.',
    constraints: ['Use plain language'],
    custom: 'Use the format: As a … I want … so that …\nAdd 3 acceptance criteria per story',
    format: 'Bullet points',
  },
  {
    id: 'prio',
    area: 'product',
    name: 'Prioritise a backlog',
    desc: 'Rank ideas and see the trade-offs.',
    vague: 'Which features should we do first?',
    role: 'a pragmatic product manager',
    objective: 'Rank the backlog items below by value and effort, and recommend what to build next quarter.',
    context:
      'We are a fictional five-person team building a budgeting app. Our goal this quarter is better retention. [Paste the backlog items here]',
    constraints: ['Explain your reasoning briefly', 'Ask me if anything is unclear'],
    custom: 'Name the main trade-off for the top item',
    format: 'Table',
  },
  {
    id: 'interview',
    area: 'ux',
    name: 'Plan user interviews',
    desc: 'Draft a guide without leading questions.',
    vague: 'Give me interview questions.',
    role: 'a senior UX researcher',
    objective: 'Write a 30-minute interview guide to understand how freelancers keep track of their invoices.',
    context:
      'Participants are fictional freelance designers. We want to learn about current habits and pain points, not test a product idea.',
    constraints: ['Use plain language'],
    custom: 'Use open, non-leading questions\nGroup questions into warm-up, main and wrap-up',
    format: 'Step-by-step list',
  },
  {
    id: 'feedback',
    area: 'ux',
    name: 'Analyse feedback',
    desc: 'Find themes in comments or survey answers.',
    vague: 'What do users think?',
    role: 'a careful UX researcher',
    objective: 'Group the feedback below into themes and say how often each theme appears.',
    context:
      'The comments are about 40 short reviews of a fictional note-taking app, so the team can decide what to fix first. [Paste the feedback here]',
    constraints: ["Don't invent facts or figures"],
    custom: 'Quote one example for each theme',
    format: 'Table',
  },
  {
    id: 'retro',
    area: 'agile',
    name: 'Prepare a sprint retro',
    desc: 'Get a fresh format for your next retrospective.',
    vague: 'Ideas for a retro.',
    role: 'an experienced Scrum Master',
    objective: 'Suggest a 45-minute retrospective format for a team that felt the last sprint was rushed.',
    context:
      'The fictional team has seven people, works remotely and has run the same "start, stop, continue" retro many times, so energy is low.',
    constraints: ['Keep it under 200 words'],
    custom: 'Include one warm-up and clear time boxes',
    format: 'Step-by-step list',
  },
];

// Role templates: common tasks for each role.
const ROLE_TEMPLATES = [
  // Project management
  {
    id: 'pm-charter',
    area: 'pm',
    name: 'Agree what success means',
    desc: 'Draft success criteria your sponsors can sign off at kick-off.',
    vague: 'Write project goals.',
    role: 'a senior project manager who has led cross-team programmes',
    objective:
      'Draft a one-page project charter with measurable success criteria, scope boundaries and decision owners.',
    context:
      'A fictional retailer is moving its 3 regional warehouses to one stock system. Two sponsors (Operations and Finance) disagree on whether speed or cost matters most, so we need shared criteria before planning starts.',
    constraints: ['Use plain language', 'Ask me if anything is unclear'],
    custom: 'Make every success criterion measurable\nList what is explicitly out of scope',
    format: 'Table',
  },
  {
    id: 'pm-scope',
    area: 'pm',
    name: 'Assess a scope change',
    desc: 'Weigh a late request against time, cost and risk.',
    vague: 'Can we add this feature?',
    role: 'a pragmatic project manager',
    objective:
      'Assess the impact of the change request below on timeline, budget, risk and quality, and give me 3 options with a recommendation.',
    context:
      'We are 6 weeks from go-live on a fictional customer-portal project. Marketing asks to add live chat. The team is fully booked and the budget has 5% contingency left. [Paste the change request here]',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Include a "do nothing" option\nState the assumptions behind each estimate',
    format: 'Table',
  },
  {
    id: 'pm-risk',
    area: 'pm',
    name: 'Map risks and dependencies',
    desc: 'Build a risk register with owners and early warnings.',
    vague: 'What are the risks?',
    role: 'an experienced risk-aware programme manager',
    objective:
      'Create a risk register for the project below, including dependencies between teams, with likelihood, impact, owner and an early-warning sign for each risk.',
    context:
      'A fictional bank is replacing its loan application form. Four teams are involved: web, core banking, legal and a vendor for identity checks. The vendor has missed dates before. [Add project details here]',
    constraints: ['Ask me if anything is unclear'],
    custom: 'Rank risks by likelihood x impact\nSuggest one mitigation per top-5 risk',
    format: 'Table',
  },
  {
    id: 'pm-status',
    area: 'pm',
    name: 'Write an honest status report',
    desc: 'Report bad news clearly to executives.',
    vague: 'Write a status update.',
    role: 'a calm, direct project manager reporting to executives',
    objective:
      'Write a status report that explains a 3-week delay honestly, what caused it, the recovery plan and the decision I need from the steering committee.',
    context:
      'The fictional project is a new HR self-service app. Testing found data-quality problems in the employee records. Executives read the report in two minutes before a monthly meeting.',
    constraints: ['Keep it under 200 words', 'Use plain language'],
    custom:
      'Start with the overall status (red, amber or green) and one-line reason\nEnd with the decision needed and by when',
    format: 'Short paragraphs',
  },
  {
    id: 'pm-recover',
    area: 'pm',
    name: 'Recover a slipping project',
    desc: 'Find realistic ways to get back on track.',
    vague: 'How do I fix a late project?',
    role: 'a turnaround project manager',
    objective:
      'Suggest realistic recovery options for the late project below and show the trade-off each one makes between scope, time, cost and team load.',
    context:
      'A fictional logistics company is building a delivery-tracking app. We are 4 weeks behind after a key developer left. The launch date is tied to a trade fair and cannot move. [Add plan details here]',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Flag any option that risks team burnout\nRecommend one option and say why',
    format: 'Table',
  },
  // Product Owner
  {
    id: 'po-no',
    area: 'po',
    name: 'Say no to a stakeholder',
    desc: 'Decline or defer a request and keep the relationship.',
    vague: 'Reply to this feature request.',
    role: 'an experienced Product Owner who protects the product goal',
    objective:
      'Draft a reply that declines (or defers) the stakeholder request below, explains why using our product goal, and offers a constructive alternative.',
    context:
      'I am the Product Owner of a fictional travel-booking app. Our product goal this quarter is fewer abandoned bookings. A sales director wants a custom report for one large client by next week. [Paste the request here]',
    constraints: ['Use plain language', 'Keep it under 200 words'],
    custom: 'Acknowledge the business need first\nOffer one concrete next step',
    format: 'Email draft',
  },
  {
    id: 'po-goal',
    area: 'po',
    name: 'Write a sprint goal',
    desc: 'Turn a pile of tickets into one clear outcome.',
    vague: 'Write a sprint goal.',
    role: 'a Product Owner coached in Scrum',
    objective:
      'Suggest 3 possible sprint goals for the backlog items below. Each should describe an outcome for users, not a list of tasks.',
    context:
      'A fictional food-delivery app. Our product goal is to make reordering faster. The team of 6 has 2 weeks. [Paste the candidate backlog items here]',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Keep each goal to one sentence\nSay which items support each goal',
    format: 'Bullet points',
  },
  {
    id: 'po-split',
    area: 'po',
    name: 'Split a big epic',
    desc: 'Break a vague epic into small, valuable slices.',
    vague: 'Break down this epic.',
    role: 'a Product Owner skilled in story slicing',
    objective:
      'Split the epic below into thin vertical slices that each deliver user value and fit in one sprint, ordered so we learn the most early.',
    context:
      'A fictional fitness app. Epic: "Users can share workout plans with friends." The team has never built social features and wants to reduce risk.',
    constraints: ['Use plain language'],
    custom: 'Name the slicing pattern used for each slice\nMark the smallest slice we could release first',
    format: 'Step-by-step list',
  },
  {
    id: 'po-align',
    area: 'po',
    name: 'Align many stakeholders',
    desc: 'Map who matters and how to keep them on board.',
    vague: 'How do I manage stakeholders?',
    role: 'a senior Product Owner who works across departments',
    objective:
      'Create a stakeholder map for the product below (power and interest), and suggest how and how often to involve each group.',
    context:
      'A fictional insurance company is building a claims app. Stakeholders include the claims team, legal, IT security, customer service, two regional managers and a board sponsor. Several of them send requests directly to developers.',
    constraints: ['Ask me if anything is unclear'],
    custom: 'Include a simple rule for where requests should go',
    format: 'Table',
  },
  {
    id: 'po-review',
    area: 'po',
    name: 'Prepare a sprint review',
    desc: 'Get useful feedback, not just a demo.',
    vague: 'Plan the sprint review.',
    role: 'an experienced Product Owner and facilitator',
    objective:
      'Plan a 45-minute sprint review that shows the increment, gathers feedback and ends with clear input for the next sprint.',
    context:
      'A fictional parking app. This sprint delivered paying by licence plate. Stakeholders from finance and customer support will attend, and past reviews turned into one-way demos.',
    constraints: ['Keep it under 200 words'],
    custom: 'Include 3 questions to ask the audience\nTime-box each part',
    format: 'Step-by-step list',
  },
  // Accounting
  {
    id: 'acc-close',
    area: 'acc',
    name: 'Speed up month-end close',
    desc: 'Find bottlenecks in your close checklist.',
    vague: 'How can we close faster?',
    role: 'an experienced financial controller',
    objective:
      'Review our month-end close steps below, find the bottlenecks and suggest a day-by-day plan to close in 5 working days.',
    context:
      'A fictional mid-sized wholesaler closes in 9 days. Most delays come from waiting for data from sales and the warehouse, and manual bank reconciliations. [Paste the close checklist here]',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Separate quick wins from changes that need new tools\nMark which steps can run in parallel',
    format: 'Table',
  },
  {
    id: 'acc-variance',
    area: 'acc',
    name: 'Explain a budget variance',
    desc: 'Write clear commentary on budget vs actual.',
    vague: 'Explain these numbers.',
    role: 'a management accountant who writes for non-finance readers',
    objective:
      'Write variance commentary for the budget-vs-actual figures below: what changed, the likely drivers and what to watch next month.',
    context:
      'Fictional figures for a regional café chain, Q3. Readers are operations managers without a finance background. [Paste the budget vs actual table here]',
    constraints: ["Don't invent facts or figures", 'Use plain language'],
    custom: 'Only comment on variances above 5%\nSay clearly where the cause is a guess',
    format: 'Bullet points',
  },
  {
    id: 'acc-recon',
    area: 'acc',
    name: 'Investigate a reconciliation gap',
    desc: 'Plan how to find a difference between two records.',
    vague: 'Why does my reconciliation not match?',
    role: 'a meticulous senior accountant',
    objective:
      'Give me a step-by-step plan to find the cause of a difference between the bank statement and the general ledger, starting with the most likely causes.',
    context:
      'Fictional company, cash account, month of October. Difference is 1,240.00. We have about 600 transactions and two payment providers. [Add what you have already checked]',
    constraints: ['Ask me if anything is unclear'],
    custom: 'List typical causes (timing, duplicates, fees, FX) and how to test each',
    format: 'Step-by-step list',
  },
  {
    id: 'acc-chase',
    area: 'acc',
    name: 'Chase missing data',
    desc: 'Ask other teams for what you need, on time.',
    vague: 'Write a reminder for missing invoices.',
    role: 'a friendly but firm accounts team lead',
    objective:
      'Draft a short message asking department heads for missing invoices and accrual details before the close deadline.',
    context:
      'Fictional company. Finance needs the details by Wednesday 12:00 for the month-end close. Last month, three departments were late, which delayed reporting by two days.',
    constraints: ['Keep it under 200 words', 'Use plain language'],
    custom: 'Include a simple checklist of what to send\nExplain briefly why the deadline matters',
    format: 'Email draft',
  },
  {
    id: 'acc-explain',
    area: 'acc',
    name: 'Explain the financials',
    desc: 'Turn a P&L into a story managers understand.',
    vague: 'Summarise the P&L.',
    role: 'a finance business partner',
    objective:
      'Explain the profit and loss statement below to department managers: the 3 most important messages and what they mean for their teams.',
    context:
      'Fictional software start-up, half-year results. Managers will read this before budget planning. [Paste the P&L summary here]',
    constraints: ["Don't invent facts or figures", 'Use plain language'],
    custom: 'Define any finance term the first time you use it',
    format: 'Short paragraphs',
  },
  // Business analysis
  {
    id: 'ba-elicit',
    area: 'ba',
    name: 'Run a requirements workshop',
    desc: 'Plan questions that uncover real needs.',
    vague: 'What should I ask stakeholders?',
    role: 'a senior business analyst',
    objective:
      'Plan a 60-minute requirements workshop with open questions that uncover goals, pain points, exceptions and success measures.',
    context:
      'A fictional city council wants a new online permit system. Attendees: two clerks, a team lead and an IT architect. People tend to describe solutions instead of problems.',
    constraints: ['Use plain language'],
    custom: 'Include follow-up prompts like "why" and "what happens if"\nAdd a way to capture exceptions',
    format: 'Step-by-step list',
  },
  {
    id: 'ba-conflict',
    area: 'ba',
    name: 'Resolve conflicting requirements',
    desc: 'Find common ground between stakeholders.',
    vague: 'Two teams want different things.',
    role: 'a neutral business analyst and facilitator',
    objective:
      'Analyse the two conflicting requirements below, identify the underlying needs of each side, and suggest options that could satisfy both.',
    context:
      "A fictional hospital is building a patient check-in kiosk. Nursing wants the fewest steps possible. Compliance wants full identity checks at every visit. [Add each side's exact requirement]",
    constraints: ['Explain your reasoning briefly'],
    custom: 'Separate stated positions from underlying interests\nSuggest questions for a joint meeting',
    format: 'Table',
  },
  {
    id: 'ba-process',
    area: 'ba',
    name: 'Map a process',
    desc: 'Describe as-is and to-be steps and find pain points.',
    vague: 'Map this process.',
    role: 'a business process analyst',
    objective:
      'Turn the process description below into clear as-is steps with roles, then mark pain points and suggest a simpler to-be process.',
    context:
      'A fictional property manager handles repair requests by phone, email and paper forms. Requests get lost and tenants complain about waiting. [Paste the current process description here]',
    constraints: ['Use plain language'],
    custom: 'Show steps as "role: action"\nMark hand-offs and waiting times',
    format: 'Step-by-step list',
  },
  {
    id: 'ba-reqs',
    area: 'ba',
    name: 'Write solution-neutral requirements',
    desc: 'Describe the need, not a preferred tool.',
    vague: 'Write requirements for a new CRM.',
    role: 'a business analyst who writes testable requirements',
    objective:
      'Rewrite the requests below as clear, testable requirements that describe the business need without assuming a specific solution.',
    context:
      'A fictional training company says "we need a CRM". Interviews show they lose track of course enquiries and follow-ups. [Paste the raw requests or notes here]',
    constraints: ['Use plain language'],
    custom: 'Give each requirement an ID and acceptance criteria\nFlag any request that is really a solution',
    format: 'Table',
  },
  {
    id: 'ba-signoff',
    area: 'ba',
    name: 'Get requirements signed off',
    desc: 'Summarise decisions so approvers can say yes.',
    vague: 'Ask for sign-off.',
    role: 'an experienced business analyst',
    objective:
      'Write a short sign-off summary of the requirements below: what is in, what is out, open questions and what approval means.',
    context:
      "A fictional energy supplier's billing-portal project. Approvers are busy department heads, and last time sign-off took three weeks of reminders. [Paste the requirements list here]",
    constraints: ['Keep it under 200 words', 'Use plain language'],
    custom: 'Make the approval request a clear yes/no question\nGive a deadline and what happens after it',
    format: 'Email draft',
  },
];

// More templates, so every area has five.
const MORE_TEMPLATES = [
  {
    id: 'pr-outcome',
    area: 'product',
    name: 'Define outcome metrics',
    desc: 'Turn a feature plan into measurable outcomes.',
    vague: 'What KPIs should we track?',
    role: 'an outcome-focused product leader',
    objective:
      'Suggest 1 primary outcome metric and 3 supporting metrics for the initiative below, with how to measure each and a realistic target.',
    context:
      'A fictional language-learning app plans a "daily streak" feature. Leadership asks for success numbers before approving it, because last year features shipped without anyone checking their effect.',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Separate outcome metrics from output metrics\nAdd one guardrail metric we must not harm',
    format: 'Table',
  },
  {
    id: 'pr-strategy',
    area: 'product',
    name: 'Explain the strategy to sales',
    desc: 'Make the roadmap make sense to customer-facing teams.',
    vague: 'Explain our roadmap.',
    role: 'a product manager who works closely with sales',
    objective:
      'Turn the product strategy below into a short briefing for sales and customer success: what we are building, why, and what to tell customers.',
    context:
      'A fictional HR software company. Sales keeps promising custom features to close deals, so customers expect things that are not on the roadmap. [Paste the strategy or roadmap summary here]',
    constraints: ['Use plain language', 'Keep it under 200 words'],
    custom: 'Include 3 example answers to "when will you build X?"',
    format: 'Bullet points',
  },
  {
    id: 'pr-discovery',
    area: 'product',
    name: 'Test an idea before building',
    desc: 'Find the riskiest assumption and a cheap test.',
    vague: 'Is this a good idea?',
    role: 'a product discovery coach',
    objective:
      'List the assumptions behind the idea below, rank them by risk, and design a small, cheap experiment for the riskiest one.',
    context:
      'A fictional grocery app wants to add meal-kit subscriptions. Nobody has talked to customers about it yet, and the team could build it in about 3 months.',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Group assumptions into desirable, viable and feasible\nDefine what result would make us stop',
    format: 'Step-by-step list',
  },
  {
    id: 'ux-recruit',
    area: 'ux',
    name: 'Write a recruitment screener',
    desc: 'Find the right participants faster.',
    vague: 'Find users to interview.',
    role: 'a UX research operations specialist',
    objective:
      'Write a short screener survey that finds the right participants for the study below and filters out people who do not fit.',
    context:
      'A fictional study with small-business owners who send at least 10 invoices a month. We need 8 participants and want a mix of experience levels.',
    constraints: ['Use plain language'],
    custom: 'Avoid questions that reveal the "right" answer\nMark which answers qualify or disqualify',
    format: 'Step-by-step list',
  },
  {
    id: 'ux-synth',
    area: 'ux',
    name: 'Synthesise interview notes',
    desc: 'Turn raw notes into insights and evidence.',
    vague: 'Summarise my interviews.',
    role: 'a senior UX researcher who is careful with evidence',
    objective:
      'Turn the interview notes below into 3 to 5 insights, each with supporting quotes and how many participants mentioned it.',
    context:
      'Six fictional interviews with parents about planning family meals. Notes are rough and from different note-takers. [Paste the notes here]',
    constraints: ["Don't invent facts or figures"],
    custom: 'Keep observations and interpretations separate\nFlag insights that rest on only one participant',
    format: 'Table',
  },
  {
    id: 'ux-impact',
    area: 'ux',
    name: 'Show research impact',
    desc: 'Connect findings to decisions and results.',
    vague: 'Write a research summary.',
    role: 'a UX research lead who reports to leadership',
    objective:
      'Write a short impact summary that links the research below to the product decisions it changed and any measurable results.',
    context:
      'Fictional research from last quarter on a checkout redesign. Leadership asks whether research is worth the budget. [Add findings, decisions and any numbers here]',
    constraints: ["Don't invent facts or figures", 'Keep it under 200 words'],
    custom: 'Use the pattern: finding, decision, result\nSay where impact is not yet measured',
    format: 'Bullet points',
  },
  {
    id: 'ag-standup',
    area: 'agile',
    name: 'Fix a boring stand-up',
    desc: 'Turn a status meeting into real coordination.',
    vague: 'Make our stand-up better.',
    role: 'an experienced Scrum Master',
    objective:
      'Suggest changes that make our daily stand-up focus on the sprint goal and blockers instead of status updates, and keep it to 15 minutes.',
    context:
      'A fictional team of 8 developers. The stand-up takes 30 minutes, people report to the manager, and problems are raised too late.',
    constraints: ['Keep it under 200 words'],
    custom: 'Give 3 changes to try for two sprints\nSay how we will know it worked',
    format: 'Bullet points',
  },
  {
    id: 'ag-impediment',
    area: 'agile',
    name: 'Escalate a blocker',
    desc: 'Get leadership to remove an impediment.',
    vague: 'Write to management about a blocker.',
    role: 'a Scrum Master who escalates clearly and calmly',
    objective:
      'Draft a short escalation that explains the impediment below, its cost to the team, and the specific decision I need from leadership.',
    context:
      'A fictional team waits up to 5 days for test environments from a central IT team. It has delayed 3 of the last 4 sprint goals.',
    constraints: ['Use plain language', 'Keep it under 200 words'],
    custom: 'Quantify the impact using only the facts given\nOffer 2 options leadership can choose from',
    format: 'Email draft',
  },
  {
    id: 'ag-dod',
    area: 'agile',
    name: 'Agree a Definition of Done',
    desc: 'Stop quality slipping between sprints.',
    vague: 'Write a definition of done.',
    role: 'an agile coach with a quality-engineering background',
    objective:
      'Propose a Definition of Done the team can actually meet, and a plan to raise it step by step over the next sprints.',
    context:
      'A fictional team ships a web shop. Bugs found after release have doubled, and testing often slips to "the next sprint". [Add your current checklist if you have one]',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Split it into "now" and "within 3 sprints"',
    format: 'Step-by-step list',
  },
  {
    id: 'ag-metrics',
    area: 'agile',
    name: 'Measure what matters',
    desc: 'Pick team metrics beyond velocity.',
    vague: 'What agile metrics should we use?',
    role: 'an agile coach who dislikes vanity metrics',
    objective:
      'Recommend 4 metrics that show whether our team delivers value and improves over time, with how to collect each and how not to misuse it.',
    context:
      'A fictional team only tracks velocity, which management compares across teams. We want to show customer and flow outcomes instead.',
    constraints: ['Explain your reasoning briefly'],
    custom: 'Include at least one flow metric and one customer metric',
    format: 'Table',
  },
  {
    id: 'ev-inbox',
    area: 'everyday',
    name: 'Triage a full inbox',
    desc: 'Sort messages into do, reply, delegate, skip.',
    vague: 'Help me with my emails.',
    role: 'a calm executive assistant',
    objective:
      'Sort the email subjects and snippets below into: reply today, schedule, delegate, or archive, and draft one-line replies for the urgent ones.',
    context:
      'I came back from a week off to 120 fictional emails. My priorities this week are a client workshop and a budget deadline. [Paste subjects and snippets here, without personal data]',
    constraints: ['Keep it under 200 words'],
    custom: 'Explain the rule you used for each group',
    format: 'Table',
  },
  {
    id: 'ev-meeting',
    area: 'everyday',
    name: 'Turn notes into actions',
    desc: 'Get decisions, owners and deadlines from a meeting.',
    vague: 'Summarise this meeting.',
    role: 'an organised project coordinator',
    objective:
      'Turn the meeting notes below into decisions, action items with owners and deadlines, and open questions.',
    context:
      'Fictional notes from a 45-minute planning meeting with 5 people. Some owners and dates are missing. [Paste the notes here]',
    constraints: ["Don't invent facts or figures"],
    custom: 'Write "owner missing" or "date missing" instead of guessing',
    format: 'Table',
  },
  {
    id: 'ev-talk',
    area: 'everyday',
    name: 'Prepare a difficult conversation',
    desc: 'Plan what to say and how to listen.',
    vague: 'How do I give feedback?',
    role: 'an experienced, empathetic team coach',
    objective:
      'Help me prepare a conversation to give a colleague constructive feedback: an opening line, the specific points, and how to respond if they get defensive.',
    context:
      'A fictional colleague often misses handover deadlines, which puts pressure on the rest of the team. We get on well and I want to keep it that way.',
    constraints: ['Use plain language'],
    custom: 'Describe behaviour and impact, not personality\nEnd with a question that invites their view',
    format: 'Step-by-step list',
  },
  {
    id: 'ev-raise',
    area: 'everyday',
    name: 'Ask for a salary increase',
    desc: 'Make a confident, evidence-based request.',
    vague: 'Write an email asking for a raise.',
    role: 'an experienced career coach who has helped people negotiate pay',
    objective:
      'Draft an email asking my manager for a meeting to discuss a salary increase, with my main achievements as evidence.',
    context:
      'I have worked 2 years as a fictional marketing specialist. Since my last review I led a product launch and took over training two new colleagues. Annual reviews are next month. [Add your achievements and, if you have it, market salary data]',
    constraints: ['Keep it under 200 words', "Don't invent facts or figures"],
    custom: 'Ask for a meeting, not a yes or no by email\nKeep the tone confident and appreciative',
    format: 'Email draft',
  },
  {
    id: 'ev-sick',
    area: 'everyday',
    name: 'Call in sick',
    desc: 'A short, clear sick-leave message.',
    vague: 'Write a sick note email.',
    role: 'a considerate colleague who writes short, clear messages',
    objective:
      'Draft a short message telling my manager I am sick today, how long I expect to be away, and what needs covering.',
    context:
      'I work in a fictional team. I have a client call at 14:00 that someone needs to move or take over. [Check your company policy for how and when to report sickness and send any certificate]',
    constraints: ['Keep it under 200 words', 'Use plain language'],
    custom: 'Do not include medical details\nMention when I will give an update',
    format: 'Email draft',
  },
  {
    id: 'ev-dayoff',
    area: 'everyday',
    name: 'Request an urgent day off',
    desc: 'Ask for short-notice leave politely.',
    vague: 'Ask for a day off tomorrow.',
    role: 'a professional, polite colleague',
    objective:
      'Draft a request for an urgent day off tomorrow, with a short reason, a handover of my open tasks and how I can be reached if needed.',
    context:
      "Something urgent came up that I need to deal with in person. In my fictional team, leave usually needs a week's notice, so I want to show I have thought about the impact.",
    constraints: ['Keep it under 200 words', 'Use plain language'],
    custom: 'Keep the reason brief, without private details\nOffer to make up the time if that is possible',
    format: 'Email draft',
  },
  {
    id: 'ev-family',
    area: 'everyday',
    name: 'Ask for family leave',
    desc: 'Request time off for a family matter, with care.',
    vague: 'Write an email for family leave.',
    role: 'an empathetic HR adviser who writes clear, respectful messages',
    objective:
      'Draft a message to my manager asking for leave to deal with a family matter, what I know about timing, and how my work can be covered.',
    context:
      'A close family member needs my support for a few days. I am not sure yet how long it will take. [Check your contract or HR policy for the leave types you can use]',
    constraints: ['Use plain language', 'Keep it under 200 words'],
    custom: 'Share only as much private detail as I choose\nAsk which leave type applies instead of assuming',
    format: 'Email draft',
  },
  {
    id: 'le-study',
    area: 'learning',
    name: 'Make a study plan',
    desc: 'Spread learning over time so it sticks.',
    vague: 'Help me learn this.',
    role: 'a learning coach who uses evidence-based study methods',
    objective:
      'Create a 4-week study plan for the topic below that uses spaced repetition and short practice sessions.',
    context:
      'I want to learn the basics of SQL for data analysis. I have 30 minutes on weekdays and 1 hour on Saturdays, and I learn best by doing.',
    constraints: ['Keep it under 200 words'],
    custom: 'Include a weekly self-test\nBuild in one catch-up slot',
    format: 'Table',
  },
  {
    id: 'le-quiz',
    area: 'learning',
    name: 'Quiz me',
    desc: 'Practise recall with questions and feedback.',
    vague: 'Test me on this.',
    role: 'a patient tutor',
    objective:
      'Quiz me on the material below one question at a time, wait for my answer, then give short feedback and the correct answer.',
    context:
      'I am preparing for a fictional certification exam on project management basics. [Paste your notes or the chapter here]',
    constraints: ['Ask me if anything is unclear'],
    custom: 'Mix easy and hard questions\nAfter 10 questions, list the topics I should review',
    format: 'Step-by-step list',
  },
  {
    id: 'le-talk',
    area: 'learning',
    name: 'Prepare a short talk',
    desc: 'Structure a presentation people remember.',
    vague: 'Make a presentation.',
    role: 'a public-speaking coach',
    objective:
      'Outline a 10-minute talk on the topic below with a strong opening, 3 key messages, one story or example, and a clear closing call to action.',
    context:
      'I will present "What I learned using AI tools at work" to 30 colleagues at a fictional company lunch-and-learn. Many are sceptical about AI.',
    constraints: ['Use plain language'],
    custom: 'Suggest one slide per key message\nInclude one question to ask the audience',
    format: 'Step-by-step list',
  },
];
const TEMPLATES = [
  ...CORE_TEMPLATES,
  ...ROLE_TEMPLATES,
  ...MORE_TEMPLATES,
  { id: 'blank', name: 'Start from scratch', desc: 'Empty fields, your own task.', blank: true },
];
