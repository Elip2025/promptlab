/* Follow-up prompts per template, shown after copying (prompt chaining). `any` is the fallback. */
const FOLLOW_UPS = {
  sum: [
    'Turn this summary into a short email to my manager.',
    'List three questions I should ask the author of the report.',
  ],
  mail: [
    'Write a shorter, more direct version of this email.',
    'Draft a polite reminder in case nobody replies by Friday.',
  ],
  plan: ['Write facilitator notes for the first activity.', 'Create a one-page handout participants can keep.'],
  explain: ['Give me a five-question quiz to check my understanding.', 'Explain it again for a technical audience.'],
  stories: ['Split the largest story into smaller ones.', 'List edge cases the team should test.'],
  prio: [
    'Write a short message explaining this priority to stakeholders.',
    'What would change if our goal were growth instead of retention?',
  ],
  interview: [
    'Write a short screener to recruit the right participants.',
    'Create a note-taking template for the interviews.',
  ],
  feedback: ['Turn the top three themes into problem statements.', 'Suggest one small experiment for each theme.'],
  retro: ['Write the invitation message for the team.', 'Suggest follow-up actions to check at the next retro.'],
  'pm-charter': [
    'Turn these criteria into a one-slide summary for the kick-off.',
    'Draft questions to ask each sponsor before the kick-off.',
  ],
  'pm-scope': [
    'Draft the message to the requester explaining the recommended option.',
    'Update the risk list with the risks this change adds.',
  ],
  'pm-risk': [
    'Turn the top 5 risks into a one-page summary for the sponsor.',
    'Suggest what to check in each weekly meeting to catch these risks early.',
  ],
  'pm-status': [
    'Write the 3 talking points I should say out loud in the meeting.',
    'Anticipate the 3 hardest questions and draft answers.',
  ],
  'pm-recover': [
    'Write the message announcing the recovery plan to the team.',
    'Create a checklist to track whether the plan is working.',
  ],
  'po-no': [
    'Write a shorter version I could send as a chat message.',
    'Suggest how to add this request to the backlog for later review.',
  ],
  'po-goal': [
    'Turn the chosen goal into a short message for stakeholders.',
    'Suggest how we will know at the review whether we met the goal.',
  ],
  'po-split': [
    'Write acceptance criteria for the first slice.',
    'Suggest how to test the first slice with real users.',
  ],
  'po-align': [
    'Draft a short note explaining the new request process to all stakeholders.',
    'Suggest an agenda for a monthly stakeholder sync.',
  ],
  'po-review': [
    'Write the invitation for the sprint review.',
    'Create a template to capture feedback during the review.',
  ],
  'acc-close': [
    'Turn the plan into a RACI table for the close team.',
    'Suggest 3 metrics to track whether the close is getting faster.',
  ],
  'acc-variance': [
    'Shorten the commentary to three sentences for the executive summary.',
    'List the questions I should ask budget owners about the biggest variance.',
  ],
  'acc-recon': [
    'Create a reusable reconciliation checklist from these steps.',
    'Explain how to document the finding for the auditors.',
  ],
  'acc-chase': [
    'Write a polite second reminder for anyone who misses the deadline.',
    'Suggest a simple tracker for who has sent what.',
  ],
  'acc-explain': [
    'Turn this into 3 slides with one message each.',
    'Write a short glossary of the finance terms used.',
  ],
  'ba-elicit': [
    'Create a template for my workshop notes.',
    'Turn the expected answers into a first draft of requirements.',
  ],
  'ba-conflict': [
    'Draft an agenda for the joint meeting.',
    'Write a neutral summary of both positions to send before the meeting.',
  ],
  'ba-process': [
    'Turn the to-be process into user stories.',
    'Suggest how to measure whether the new process is faster.',
  ],
  'ba-reqs': [
    'Check these requirements for ambiguity and gaps.',
    'Turn them into a traceability table linked to business goals.',
  ],
  'ba-signoff': [
    'Write a friendly reminder for approvers who have not replied.',
    'Draft a short change-control note for requests after sign-off.',
  ],
  'pr-outcome': [
    'Draft how we will report these metrics to leadership each month.',
    'Suggest what we would change if the main metric does not move.',
  ],
  'pr-strategy': [
    'Turn this briefing into a one-page FAQ for sales.',
    'Write a short reply sales can use when a customer asks for a custom feature.',
  ],
  'pr-discovery': [
    'Write the interview questions for the experiment.',
    'Draft a one-page summary of what we learned and the decision.',
  ],
  'ux-recruit': [
    'Write the invitation email for qualified participants.',
    'Create a consent and scheduling checklist.',
  ],
  'ux-synth': [
    'Turn the top insight into a "how might we" question.',
    'Suggest what to research next to fill the gaps.',
  ],
  'ux-impact': [
    'Turn this into 3 slides for a leadership meeting.',
    'Suggest how to track research impact from now on.',
  ],
  'ag-standup': [
    'Write a short message to the team introducing the new format.',
    'Create a 2-question check-in to review the change after two sprints.',
  ],
  'ag-impediment': [
    'Write a follow-up if there is no answer in a week.',
    'Suggest a workaround the team can use in the meantime.',
  ],
  'ag-dod': [
    'Turn the Definition of Done into a checklist for pull requests.',
    'Plan a short team session to agree on it.',
  ],
  'ag-metrics': [
    'Design a simple monthly dashboard for these metrics.',
    'Write a note to management on why we stop comparing velocity.',
  ],
  'ev-inbox': [
    'Draft a short out-of-office message for next time.',
    'Suggest 3 email rules that would stop this from happening again.',
  ],
  'ev-meeting': [
    'Write the follow-up email with these actions.',
    'Draft the agenda for the next meeting based on open questions.',
  ],
  'ev-talk': [
    'Role-play the conversation with me, playing my colleague.',
    'Write a short follow-up message after the conversation.',
  ],
  'ev-raise': [
    'Prepare me for the meeting: likely questions and how to answer them.',
    'Draft a polite reply if my manager says "not now".',
  ],
  'ev-sick': [
    'Write a short update for when I know how long I will be away.',
    'Draft a handover note for the colleague covering my tasks.',
  ],
  'ev-dayoff': ['Write a short handover note for my open tasks.', 'Draft a thank-you message for when I am back.'],
  'ev-family': [
    'Write a short update for when I know more about timing.',
    'Draft an out-of-office message that keeps details private.',
  ],
  'le-study': ['Create flashcards for week 1.', 'Give me a small practice project for week 4.'],
  'le-quiz': ['Explain the topics I got wrong in a different way.', 'Create a one-page cheat sheet of the key points.'],
  'le-talk': [
    'Write the opening 30 seconds word for word.',
    'Suggest answers to the 3 most likely sceptical questions.',
  ],
  any: [
    'Check your answer against my constraints and improve it.',
    'What is missing from my request that would make your answer better?',
  ],
};
