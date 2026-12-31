(() => {
  const $ = (s) => document.querySelector(s);
  const f = { role: $('#f-role'), objective: $('#f-objective'), context: $('#f-context'), constraints: $('#f-constraints'), example: $('#f-example') };
  const state = { tpl: null, chips: new Set(), format: '', edited: false, view: 'mine', triedCopy: false };
  const ask = document.getElementById('f-ask');
  const fieldEx = document.querySelector('[data-f="example"]');
  let undo = null;

  // templates
  // Library: areas, and follow-up prompts per template (prompt chaining).
  const AREAS = { popular: 'Popular', all: 'All', pm: 'Project management', po: 'Product Owner', ba: 'Business analysis', acc: 'Accounting', product: 'Product', ux: 'UX research', agile: 'Agile', everyday: 'Everyday', learning: 'Learning' };
  const POPULAR = ['sum', 'mail', 'pm-status', 'po-no', 'ba-elicit', 'acc-variance'];
  const AREA_OF = { sum: 'everyday', mail: 'everyday', plan: 'learning', explain: 'learning' };
  TEMPLATES.forEach(t => { if (!t.area && !t.blank) t.area = AREA_OF[t.id]; });
  const NEXT = {
    sum: ['Turn this summary into a short email to my manager.', 'List three questions I should ask the author of the report.'],
    mail: ['Write a shorter, more direct version of this email.', 'Draft a polite reminder in case nobody replies by Friday.'],
    plan: ['Write facilitator notes for the first activity.', 'Create a one-page handout participants can keep.'],
    explain: ['Give me a five-question quiz to check my understanding.', 'Explain it again for a technical audience.'],
    stories: ['Split the largest story into smaller ones.', 'List edge cases the team should test.'],
    prio: ['Write a short message explaining this priority to stakeholders.', 'What would change if our goal were growth instead of retention?'],
    interview: ['Write a short screener to recruit the right participants.', 'Create a note-taking template for the interviews.'],
    feedback: ['Turn the top three themes into problem statements.', 'Suggest one small experiment for each theme.'],
    retro: ['Write the invitation message for the team.', 'Suggest follow-up actions to check at the next retro.'],
    'pm-charter': ['Turn these criteria into a one-slide summary for the kick-off.', 'Draft questions to ask each sponsor before the kick-off.'],
    'pm-scope': ['Draft the message to the requester explaining the recommended option.', 'Update the risk list with the risks this change adds.'],
    'pm-risk': ['Turn the top 5 risks into a one-page summary for the sponsor.', 'Suggest what to check in each weekly meeting to catch these risks early.'],
    'pm-status': ['Write the 3 talking points I should say out loud in the meeting.', 'Anticipate the 3 hardest questions and draft answers.'],
    'pm-recover': ['Write the message announcing the recovery plan to the team.', 'Create a checklist to track whether the plan is working.'],
    'po-no': ['Write a shorter version I could send as a chat message.', 'Suggest how to add this request to the backlog for later review.'],
    'po-goal': ['Turn the chosen goal into a short message for stakeholders.', 'Suggest how we will know at the review whether we met the goal.'],
    'po-split': ['Write acceptance criteria for the first slice.', 'Suggest how to test the first slice with real users.'],
    'po-align': ['Draft a short note explaining the new request process to all stakeholders.', 'Suggest an agenda for a monthly stakeholder sync.'],
    'po-review': ['Write the invitation for the sprint review.', 'Create a template to capture feedback during the review.'],
    'acc-close': ['Turn the plan into a RACI table for the close team.', 'Suggest 3 metrics to track whether the close is getting faster.'],
    'acc-variance': ['Shorten the commentary to three sentences for the executive summary.', 'List the questions I should ask budget owners about the biggest variance.'],
    'acc-recon': ['Create a reusable reconciliation checklist from these steps.', 'Explain how to document the finding for the auditors.'],
    'acc-chase': ['Write a polite second reminder for anyone who misses the deadline.', 'Suggest a simple tracker for who has sent what.'],
    'acc-explain': ['Turn this into 3 slides with one message each.', 'Write a short glossary of the finance terms used.'],
    'ba-elicit': ['Create a template for my workshop notes.', 'Turn the expected answers into a first draft of requirements.'],
    'ba-conflict': ['Draft an agenda for the joint meeting.', 'Write a neutral summary of both positions to send before the meeting.'],
    'ba-process': ['Turn the to-be process into user stories.', 'Suggest how to measure whether the new process is faster.'],
    'ba-reqs': ['Check these requirements for ambiguity and gaps.', 'Turn them into a traceability table linked to business goals.'],
    'ba-signoff': ['Write a friendly reminder for approvers who have not replied.', 'Draft a short change-control note for requests after sign-off.'],
    'pr-outcome': ['Draft how we will report these metrics to leadership each month.', 'Suggest what we would change if the main metric does not move.'],
    'pr-strategy': ['Turn this briefing into a one-page FAQ for sales.', 'Write a short reply sales can use when a customer asks for a custom feature.'],
    'pr-discovery': ['Write the interview questions for the experiment.', 'Draft a one-page summary of what we learned and the decision.'],
    'ux-recruit': ['Write the invitation email for qualified participants.', 'Create a consent and scheduling checklist.'],
    'ux-synth': ['Turn the top insight into a "how might we" question.', 'Suggest what to research next to fill the gaps.'],
    'ux-impact': ['Turn this into 3 slides for a leadership meeting.', 'Suggest how to track research impact from now on.'],
    'ag-standup': ['Write a short message to the team introducing the new format.', 'Create a 2-question check-in to review the change after two sprints.'],
    'ag-impediment': ['Write a follow-up if there is no answer in a week.', 'Suggest a workaround the team can use in the meantime.'],
    'ag-dod': ['Turn the Definition of Done into a checklist for pull requests.', 'Plan a short team session to agree on it.'],
    'ag-metrics': ['Design a simple monthly dashboard for these metrics.', 'Write a note to management on why we stop comparing velocity.'],
    'ev-inbox': ['Draft a short out-of-office message for next time.', 'Suggest 3 email rules that would stop this from happening again.'],
    'ev-meeting': ['Write the follow-up email with these actions.', 'Draft the agenda for the next meeting based on open questions.'],
    'ev-talk': ['Role-play the conversation with me, playing my colleague.', 'Write a short follow-up message after the conversation.'],
    'ev-raise': ['Prepare me for the meeting: likely questions and how to answer them.', 'Draft a polite reply if my manager says "not now".'],
    'ev-sick': ['Write a short update for when I know how long I will be away.', 'Draft a handover note for the colleague covering my tasks.'],
    'ev-dayoff': ['Write a short handover note for my open tasks.', 'Draft a thank-you message for when I am back.'],
    'ev-family': ['Write a short update for when I know more about timing.', 'Draft an out-of-office message that keeps details private.'],
    'le-study': ['Create flashcards for week 1.', 'Give me a small practice project for week 4.'],
    'le-quiz': ['Explain the topics I got wrong in a different way.', 'Create a one-page cheat sheet of the key points.'],
    'le-talk': ['Write the opening 30 seconds word for word.', 'Suggest answers to the 3 most likely sceptical questions.'],
    any: ['Check your answer against my constraints and improve it.', 'What is missing from my request that would make your answer better?']
  };
  let area = 'popular';
  const ideasFor = () => { const t = TEMPLATES.find(t => t.id === state.tpl); return IDEAS[state.tpl] || (t && IDEAS[t.area]) || IDEAS.any; };
  function renderTemplates() {
    $('#filters').innerHTML = Object.entries(AREAS).map(([k, v]) => `<button type="button" class="chip" aria-pressed="${k === area}" data-area="${k}">${v}</button>`).join('');
    $('#tpls').innerHTML = TEMPLATES.filter(t => area === 'all' || t.blank || (area === 'popular' ? POPULAR.includes(t.id) : t.area === area)).map(t => `<li><button type="button" class="tpl${t.blank ? ' blank' : ''}" aria-pressed="${t.id === state.tpl}" data-id="${t.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t.id] || ICON[t.area]}</svg>${t.area ? `<span class="tg">${AREAS[t.area]}</span>` : ''}<b>${t.name}</b><span>${t.desc}</span></button></li>`).join('');
  }
  $('#chips').innerHTML = CONSTRAINTS.map(c => `<button type="button" class="chip" aria-pressed="false">${c}</button>`).join('');
  $('#formats').innerHTML = FORMATS.map(c => `<button type="button" class="chip" role="radio" aria-checked="false" tabindex="-1">${c}</button>`).join('');
  document.querySelector('#formats .chip').tabIndex = 0;

  const esc = (s) => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const val = (k) => f[k].value.trim();
  const constraintList = () => [...state.chips, ...val('constraints').split('\n').map(s => s.trim()).filter(Boolean)];

  function blocks() {
    return [
      ['Role', !!val('role')], ['Objective', !!val('objective')], ['Context', !!val('context')],
      ['Constraints', constraintList().length > 0], ['Output format', !!state.format]
    ];
  }
  function assemble(html) {
    const H = (t) => html ? `<span class="h">## ${t}</span>` : `## ${t}`;
    const P = (v, ph) => v ? (html ? esc(v) : v) : (html ? `<span class="ph">${ph}</span>` : null);
    const parts = [];
    const add = (title, v, ph) => { const b = P(v, ph); if (b !== null) parts.push(`${H(title)}\n${b}`); };
    if (val('role')) add('Role', `You are ${val('role').replace(/^you are\s+/i, '')}.`.replace(/\.\.$/, '.'));
    add('Objective', val('objective'), 'Required: what should the AI do?');
    add('Context', val('context'), 'Required: who is it for, what is the situation?');
    const cl = constraintList();
    if (cl.length) add('Constraints', cl.map(c => `- ${c}`).join('\n'));
    add('Output format', state.format ? `Answer as: ${state.format}.` : '', 'Required: pick a format.');
    if (val('example')) add('Example of a good answer', `Here is the kind of answer I want. Match its style, not its content:\n${val('example')}`);
    if (ask.checked) add('Before you start', 'Ask me up to 3 short questions about anything important that is missing. Wait for my answers before you write the full response.');
    return parts.join('\n\n');
  }
  // Vague version: the template's curated one-liner, or the first sentence of the user's own objective.
  function vagueText() {
    const t = TEMPLATES.find(t => t.id === state.tpl);
    const o = val('objective');
    if (t && !t.blank && o === t.objective) return t.vague;
    if (!o) return '';
    const first = o.split(/(?<=[.!?])\s/)[0].replace(/\s+(so|so that|for|because)\s.*$/i, '').replace(/[.!?]?$/, '.');
    return first;
  }
  const filledReq = () => [val('objective'), val('context'), state.format].filter(Boolean).length;
  const isEmpty = () => !val('role') && !val('objective') && !val('context') && !constraintList().length && !state.format;

  // "Make it stronger": transparent rules, each with a one-click fix. Based on common advice in vendor
  // prompting guides (context and why, examples, permission to say "not sure", say what to do).
  const DONT_CHIP = "Don't invent facts or figures";
  const UNSURE = "If you're not sure or something is missing, say so instead of guessing.";
  function tips() {
    const out = [];
    const o = val('objective'), c = val('context'), cl = constraintList();
    if (!o && !c) return out;
    if (o && o.split(/\s+/).length < 6) out.push({ act: 'obj', t: 'Say what a good result looks like', d: 'Your objective is very short.', b: 'Improve it' });
    if (c && c.split(/\s+/).length < 12) out.push({ act: 'ctx', t: 'Add more context', d: 'Who is the audience, and what do they already know?', b: 'Add context' });
    if (c && !/\b(because|so|goal|purpose|in order to|why|aim)\b/i.test(c + ' ' + o)) out.push({ act: 'why', t: 'Explain why', d: 'Knowing the purpose helps the AI make better choices.', b: 'Add the goal' });
    if (!val('example') && fieldEx.hidden) out.push({ act: 'example', t: 'Show one example', d: 'One example of a good answer often works better than more rules.', b: 'Add example' });
    if (state.chips.has(DONT_CHIP)) out.push({ act: 'dont', t: 'Say what to do, not what not to do', d: `Swap "${DONT_CHIP}" for a positive instruction.`, b: 'Rewrite it' });
    const neg = val('constraints').split('\n').find(l => /^\s*(don'?t|do not|never|avoid)\b/i.test(l));
    if (neg) out.push({ act: 'neg', t: 'Say what to do instead', d: `"${neg.trim().slice(0, 60)}" tells the AI what to avoid. Describe the result you want.`, b: 'Edit it' });
    if (!cl.some(x => x === UNSURE)) out.push({ act: 'unsure', t: 'Allow "I\'m not sure"', d: 'Gives the AI permission to flag gaps instead of guessing.', b: 'Add it' });
    if (!cl.length) out.push({ act: 'limit', t: 'Set a length', d: 'Without a limit, answers often run long.', b: 'Add 200-word limit' });
    if (!val('role')) out.push({ act: 'role', t: 'Give it a role', d: 'A role sets the right expertise and tone.', b: 'Add a role' });
    return out;
  }
  function applyTip(act) {
    const focusEnd = el => { el.focus(); el.setSelectionRange(el.value.length, el.value.length); };
    const addLine = t => { f.constraints.value = (val('constraints') ? val('constraints') + '\n' : '') + t; };
    let msg = '', target = null;
    if (act === 'obj') { target = f.objective; msg = 'Add who it is for and what "good" looks like.'; }
    else if (act === 'ctx') { target = f.context; msg = 'Tap an idea under Context, or write your own.'; }
    else if (act === 'why') { f.context.value = val('context') + ' The goal is '; target = f.context; msg = 'Finish the sentence: the goal is…'; }
    else if (act === 'example') { fieldEx.hidden = false; target = f.example; msg = 'Example field added.'; }
    else if (act === 'dont') { state.chips.delete(DONT_CHIP); addLine('Only use facts and figures from the material I provide.'); syncChips(); msg = 'Rewritten as a positive instruction.'; }
    else if (act === 'neg') { target = f.constraints; const v = f.constraints.value, l = v.split('\n').find(l => /^\s*(don'?t|do not|never|avoid)\b/i.test(l)); const i = v.indexOf(l); f.constraints.focus(); f.constraints.setSelectionRange(i, i + l.length); msg = 'Selected. Rewrite it as what you want instead.'; render(); status(msg, ''); return; }
    else if (act === 'unsure') { addLine(UNSURE); msg = 'Added: permission to say "not sure".'; }
    else if (act === 'limit') { state.chips.add('Keep it under 200 words'); syncChips(); msg = 'Added a 200-word limit.'; }
    else if (act === 'role') { f.role.value = ideasFor().role[0]; markIdeas(); msg = `Role set to "${val('role')}". Change it any time.`; }
    render(); markIdeas(); status(msg, 'ok');
    if (target) focusEnd(target); else $('#tips-h').focus();
  }

  function render() {
    // meter
    const vb = state.view === 'vague' ? vagueText() : null;
    const shown = vb !== null ? blocks().map(([n]) => [n, n === 'Objective' && !!vb]) : blocks();
    $('#meter').innerHTML = shown.map(([n, on]) => `<span class="${on ? 'on' : ''}">${n}<span class="vh">${on ? ' included' : ' missing'}</span></span>`).join('');
    document.getElementById('out').classList.toggle('is-vague', state.view === 'vague');
    $('#req-count').textContent = `${filledReq()} of 3`;
    const pre = $('#pre');
    if (state.view === 'vague') {
      const v = vagueText();
      const missing = blocks().filter(([n, on]) => on && n !== 'Objective').map(([n]) => n.toLowerCase());
      pre.innerHTML = v
        ? `<span class="vague-label">Vague version</span>${esc(v)}\n\n<span class="vague-note">This is how the same request often starts. ${missing.length ? `Compared with yours, it leaves out the ${missing.join(', ').replace(/, ([^,]*)$/, ' and $1')}, so the model has to guess ${missing.length === 1 ? "it" : "them"}.` : 'Add context, constraints or a format to your version to see the difference.'} Switch back to <b>Yours</b> to compare.</span>`
        : `<div class="empty"><b>Nothing to compare yet</b><p>Choose a starting point or write an objective, then switch here to see the vague version of the same request.</p></div>`;
    } else if (isEmpty() && !state.edited) {
      pre.innerHTML = `<div class="empty"><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="6" width="108" height="68" rx="8"/><path d="M20 24h40M20 36h70M20 48h56M20 60h30"/></svg><b>Your prompt appears here</b><p>Choose a starting point above, or fill in the fields. The prompt builds as you type.</p></div>`;
    } else if (!state.edited) {
      pre.innerHTML = assemble(true);
    } else {
      pre.textContent = $('#edit').value;
    }
    if (!state.edited) $('#edit').value = isEmpty() ? '' : assemble(false);
    const text = currentText();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    $('#count').textContent = `${words} word${words === 1 ? '' : 's'} · ${text.length} characters`;
    const t = state.edited ? [] : tips();
    const started = !state.edited && (val('objective') || val('context'));
    $('#tips').innerHTML = t.map(x => `<li><span><b>${x.t}</b>${esc(x.d)}</span><button type="button" class="btn btn-sm" data-act="${x.act}">${x.b}</button></li>`).join('')
      + (started ? `<li class="test"><span><b>Then test it</b>Paste it into two new chats and compare the answers. Change one thing at a time, and keep the version that works.</span></li>` : '');
    $('#tips-h').hidden = !started;
    $('#tips-n').textContent = t.length ? `${t.length} suggestion${t.length === 1 ? '' : 's'}` : 'Looks well structured';
    if (fieldEx) fieldEx.hidden = !val('example') && fieldEx.dataset.open !== '1' ? fieldEx.hidden : false;
    $('#banner').classList.toggle('show', state.edited);
    if (state.triedCopy) validate();
  }
  const currentText = () => state.edited ? $('#edit').value.trim() : (isEmpty() ? '' : assemble(false));

  function validate() {
    const miss = [];
    [['objective', !val('objective')], ['context', !val('context')], ['format', !state.format]].forEach(([k, bad]) => {
      document.querySelector(`[data-f="${k}"]`).classList.toggle('has-error', bad);
      if (k !== 'format') f[k].setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) miss.push(k);
    });
    return miss;
  }

  function status(msg, kind) {
    const s = $('#status'); s.className = 'status ' + (kind || ''); s.innerHTML = msg;
  }

  function renderIdeas() {
    const set = ideasFor();
    document.querySelectorAll('.ideas').forEach(box => {
      const k = box.dataset.for, list = set[k] || [];
      const lbl = { role: 'Ideas', objective: state.tpl && set !== IDEAS.any ? 'Or try' : 'Start with', context: 'Add' }[k];
      box.innerHTML = `<span class="ideas-l" aria-hidden="true">${lbl}</span>` + list.map(t => `<button type="button" class="idea" data-k="${k}">${esc(t)}</button>`).join('');
    });
    markIdeas();
  }
  function markIdeas() {
    document.querySelectorAll('.idea').forEach(b => {
      const v = f[b.dataset.k].value, t = b.textContent;
      const used = b.dataset.k === 'role' ? v.trim() === t : (!t.includes('…') && v.includes(t));
      b.classList.toggle('used', used); b.setAttribute('aria-pressed', String(used));
    });
  }
  function useIdea(b) {
    const k = b.dataset.k, el = f[k], t = b.textContent;
    if (k === 'role') el.value = el.value.trim() === t ? '' : t;
    else if (t.includes('…')) { const stub = t.split('…')[0]; el.value = (el.value.trim() ? el.value.trim() + (k === 'objective' ? ' ' : '\n') : '') + stub; }
    else if (el.value.includes(t)) el.value = el.value.replace(t, '').replace(/\n{2,}/g, '\n').trim();
    else if (k === 'objective') el.value = t + '.';
    else el.value = (el.value.trim() ? el.value.trim() + '\n' : '') + t;
    el.dispatchEvent(new Event('input'));
    if (t.includes('…')) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
  function showNext() {
    const list = [...(NEXT[state.tpl] || []), ...NEXT.any].slice(0, 3);
    $('#next-list').innerHTML = list.map(t => `<li><span>${esc(t)}</span><button type="button" class="btn btn-sm" data-next="${esc(t)}">Copy</button></li>`).join('');
    $('#next').hidden = false;
  }
  // Share link: the prompt lives only in the link's #fragment, which browsers never send to the server.
  const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
  async function share() {
    if (isEmpty()) { status('Fill in at least one field before sharing.', 'bad'); return; }
    const o = { t: state.tpl, r: f.role.value, o: f.objective.value, c: f.context.value, k: f.constraints.value, x: f.example.value, ch: [...state.chips], fm: state.format, a: ask.checked };
    const url = location.origin + location.pathname + '#p=' + enc(o);
    const note = 'The link contains your prompt text, so share it only with people who should see it. Nothing is stored on a server.';
    try { await navigator.clipboard.writeText(url); status(`<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Link copied. ${note}`, 'ok'); }
    catch (e) { status(`Copy the link below. ${note}<input class="share-out" id="share-out" readonly aria-label="Share link">`, ''); const i = $('#share-out'); i.value = url; i.focus(); i.select(); }
  }
  function loadShared() {
    const m = location.hash.match(/^#p=([A-Za-z0-9_-]+)$/); if (!m) return;
    try {
      const o = dec(m[1]);
      const str = v => typeof v === 'string' ? v.slice(0, 2000) : '';
      state.tpl = TEMPLATES.some(t => t.id === o.t) ? o.t : null;
      f.role.value = str(o.r); f.objective.value = str(o.o); f.context.value = str(o.c); f.constraints.value = str(o.k); f.example.value = str(o.x);
      state.chips = new Set((Array.isArray(o.ch) ? o.ch : []).filter(c => CONSTRAINTS.includes(c)));
      state.format = FORMATS.includes(o.fm) ? o.fm : ''; ask.checked = o.a === true; fieldEx.hidden = !val('example');
      syncChips(); renderTemplates(); renderIdeas();
      status('Opened a shared prompt. Change anything you like.', 'ok');
    } catch (e) { status('This share link could not be opened. It may be incomplete.', 'bad'); }
  }
  function applyTemplate(id) {
    const t = TEMPLATES.find(t => t.id === id);
    state.tpl = id; state.edited = false; state.triedCopy = false; state.view = 'mine';
    document.querySelectorAll('.tpl').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    f.role.value = t.role || ''; f.objective.value = t.objective || ''; f.context.value = t.context || ''; f.constraints.value = t.custom || ''; f.example.value = '';
    state.chips = new Set(t.constraints || []); state.format = t.format || '';
    fieldEx.hidden = !val('example'); $('#next').hidden = true;
    syncChips(); renderIdeas(); setView('mine'); setEditing(false);
    document.querySelectorAll('.field').forEach(el => el.classList.remove('has-error'));
    status(t.blank ? 'Fields cleared. Start with the objective.' : `Loaded “${t.name}”. Change anything you like.`, '');
    render();
    if (t.blank) f.objective.focus();
  }
  function syncChips() {
    document.querySelectorAll('#chips .chip').forEach(b => b.setAttribute('aria-pressed', String(state.chips.has(b.textContent))));
    document.querySelectorAll('#formats .chip').forEach(b => { const on = b.textContent === state.format; b.setAttribute('aria-checked', String(on)); });
    const fs = [...document.querySelectorAll('#formats .chip')]; const sel = fs.find(b => b.getAttribute('aria-checked') === 'true');
    fs.forEach(b => b.tabIndex = (b === (sel || fs[0])) ? 0 : -1);
  }
  function setView(v) {
    state.view = v;
    document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    if (v === 'vague') setEditing(false, true);
    render();
  }
  function setEditing(on, keep) {
    const out = $('#out'); const b = $('#editBtn');
    if (on) {
      if (state.view === 'vague') setView('mine');
      $('#edit').value = currentText(); out.classList.add('editing'); b.setAttribute('aria-pressed', 'true'); b.querySelector('span').textContent = 'Done editing'; $('#edit').focus();
    } else {
      out.classList.remove('editing'); b.setAttribute('aria-pressed', 'false'); b.querySelector('span').textContent = 'Edit text';
      if (state.edited && !keep) $('#pre').textContent = $('#edit').value;
    }
  }

  async function copy() {
    state.triedCopy = true;
    if (state.view === 'vague') setView('mine');
    const miss = state.edited ? [] : validate();
    const restore = () => ['#copy', '#copy2'].forEach(s => { const b = $(s); if (b.dataset.label) b.innerHTML = b.dataset.label; });
    restore();
    if (miss.length) {
      const names = { objective: 'Objective', context: 'Context', format: 'Output format' };
      status(`<svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg> Fill in ${miss.map(m => names[m]).join(', ')} before copying.`, 'bad');
      const first = miss[0]; (first === 'format' ? document.querySelector('#formats .chip') : f[first]).focus();
      return;
    }
    const text = currentText();
    try {
      await navigator.clipboard.writeText(text);
      status(`<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Copied. Paste it into the AI tool you use.`, 'ok');
      showNext();
      ['#copy', '#copy2'].forEach(s => { const b = $(s); b.dataset.label ??= b.innerHTML; b.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Copied'; setTimeout(() => b.innerHTML = b.dataset.label, 2200); });
    } catch (e) {
      setEditing(true); $('#edit').select();
      status(`<svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg> Your browser blocked copying. The text is selected: press Ctrl+C (⌘C on Mac).`, 'bad');
    }
  }

  function reset() {
    if (isEmpty() && !state.edited) { status('Nothing to clear yet.', ''); return; }
    undo = { tpl: state.tpl, chips: new Set(state.chips), format: state.format, edited: state.edited, edit: $('#edit').value,
      v: Object.fromEntries(Object.entries(f).map(([k, el]) => [k, el.value])) };
    Object.values(f).forEach(el => el.value = '');
    undo.ask = ask.checked; undo.ex = fieldEx.hidden; ask.checked = false; fieldEx.hidden = true; renderIdeas();
    state.tpl = null; state.chips.clear(); state.format = ''; state.edited = false; state.triedCopy = false;
    document.querySelectorAll('.tpl').forEach(b => b.setAttribute('aria-pressed', 'false'));
    document.querySelectorAll('.field').forEach(el => el.classList.remove('has-error'));
    syncChips(); setEditing(false); setView('mine');
    status('All fields cleared. <button type="button" class="link-btn" id="undo">Undo</button>', '');
    $('#undo').addEventListener('click', () => {
      Object.entries(undo.v).forEach(([k, v]) => f[k].value = v);
      ask.checked = undo.ask; fieldEx.hidden = undo.ex; state.tpl = undo.tpl; renderIdeas(); state.chips = undo.chips; state.format = undo.format; state.edited = undo.edited; $('#edit').value = undo.edit;
      document.querySelectorAll('.tpl').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === state.tpl)));
      syncChips(); if (state.edited) $('#pre').textContent = undo.edit; render(); status('Restored.', 'ok');
    });
  }

  // events
  $('#tpls').addEventListener('click', e => { const b = e.target.closest('.tpl'); if (b) applyTemplate(b.dataset.id); });
  $('#filters').addEventListener('click', e => { const b = e.target.closest('[data-area]'); if (!b) return; area = b.dataset.area; renderTemplates(); const n = $('#tpls').children.length - 1; status(`${n} template${n === 1 ? '' : 's'} in ${AREAS[area]}.`, ''); $(`[data-area="${area}"]`).focus(); });
  $('#share').addEventListener('click', share);
  $('#next-list').addEventListener('click', async e => { const b = e.target.closest('[data-next]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.next); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 2000); }
    catch (err) { status('Your browser blocked copying. Select the text and press Ctrl+C (⌘C on Mac).', 'bad'); } });
  Object.values(f).forEach(el => el.addEventListener('input', () => { if (state.view === 'vague') setView('mine'); else render(); }));
  $('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const t = b.textContent; state.chips.has(t) ? state.chips.delete(t) : state.chips.add(t); syncChips(); render(); });
  $('#formats').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state.format = state.format === b.textContent ? '' : b.textContent; syncChips(); render(); });
  $('#formats').addEventListener('keydown', e => {
    const fs = [...document.querySelectorAll('#formats .chip')]; const i = fs.indexOf(document.activeElement);
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d == null || i < 0) return;
    e.preventDefault(); const n = fs[(i + d + fs.length) % fs.length]; state.format = n.textContent; syncChips(); n.focus(); render();
  });
  document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#editBtn').addEventListener('click', () => setEditing($('#editBtn').getAttribute('aria-pressed') !== 'true'));
  $('#edit').addEventListener('input', () => { state.edited = true; render(); });
  $('#rebuild').addEventListener('click', () => { state.edited = false; setEditing(false); render(); status('Rebuilt from the fields. Your direct edits were replaced.', ''); });
  $('#copy').addEventListener('click', copy); $('#copy2').addEventListener('click', copy);
  $('#reset').addEventListener('click', reset);
  document.querySelectorAll('.ideas').forEach(box => box.addEventListener('click', e => { const b = e.target.closest('.idea'); if (b) useIdea(b); }));
  Object.values(f).forEach(el => el.addEventListener('input', markIdeas));
  ask.addEventListener('change', render);
  $('#tips').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) applyTip(b.dataset.act); });
  renderTemplates(); renderIdeas(); loadShared();
  render();
})();
