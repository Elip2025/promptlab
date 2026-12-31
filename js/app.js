/* PromptLab: builds a structured prompt from form fields. No AI model is called and nothing leaves the page. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const ico = id => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const f = {
    role: $('#f-role'),
    objective: $('#f-objective'),
    context: $('#f-context'),
    constraints: $('#f-constraints'),
    example: $('#f-example'),
  };
  const state = { tpl: null, chips: new Set(), format: '', edited: false, view: 'mine', triedCopy: false };
  const ask = $('#f-ask');
  const fieldEx = $('[data-f="example"]');

  // ---------- Template library ----------
  let area = 'popular';
  const templateById = id => TEMPLATES.find(t => t.id === id);
  const ideasFor = () => {
    const t = templateById(state.tpl);
    return IDEAS[state.tpl] || (t && IDEAS[t.area]) || IDEAS.any;
  };
  function renderTemplates() {
    $('#filters').innerHTML = Object.entries(AREAS)
      .map(([k, v]) => `<button type="button" class="chip" aria-pressed="${k === area}" data-area="${k}">${v}</button>`)
      .join('');
    $('#tpls').innerHTML = TEMPLATES.filter(
      t => area === 'all' || t.blank || (area === 'popular' ? POPULAR.includes(t.id) : t.area === area),
    )
      .map(
        t =>
          `<li><button type="button" class="tpl${t.blank ? ' blank' : ''}" aria-pressed="${t.id === state.tpl}" data-id="${t.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t.id] || ICON[t.area]}</svg>${t.area ? `<span class="tg">${AREAS[t.area]}</span>` : ''}<b>${t.name}</b><span>${t.desc}</span></button></li>`,
      )
      .join('');
  }
  $('#chips').innerHTML = CONSTRAINTS.map(
    c => `<button type="button" class="chip" aria-pressed="false">${c}</button>`,
  ).join('');
  $('#formats').innerHTML = FORMATS.map(
    c => `<button type="button" class="chip" role="radio" aria-checked="false" tabindex="-1">${c}</button>`,
  ).join('');

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const val = k => f[k].value.trim();
  const constraintList = () => [
    ...state.chips,
    ...val('constraints')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean),
  ];

  function blocks() {
    return [
      ['Role', !!val('role')],
      ['Objective', !!val('objective')],
      ['Context', !!val('context')],
      ['Constraints', constraintList().length > 0],
      ['Output format', !!state.format],
    ];
  }
  function assemble(html) {
    const H = t => (html ? `<span class="h">## ${t}</span>` : `## ${t}`);
    const P = (v, ph) => (v ? (html ? esc(v) : v) : html ? `<span class="ph">${ph}</span>` : null);
    const parts = [];
    const add = (title, v, ph) => {
      const b = P(v, ph);
      if (b !== null) parts.push(`${H(title)}\n${b}`);
    };
    if (val('role')) add('Role', `You are ${val('role').replace(/^you are\s+/i, '')}.`.replace(/\.\.$/, '.'));
    add('Objective', val('objective'), 'Required: what should the AI do?');
    add('Context', val('context'), 'Required: who is it for, what is the situation?');
    const cl = constraintList();
    if (cl.length) add('Constraints', cl.map(c => `- ${c}`).join('\n'));
    add('Output format', state.format ? `Answer as: ${state.format}.` : '', 'Required: pick a format.');
    if (val('example'))
      add(
        'Example of a good answer',
        `Here is the kind of answer I want. Match its style, not its content:\n${val('example')}`,
      );
    if (ask.checked)
      add(
        'Before you start',
        'Ask me up to 3 short questions about anything important that is missing. Wait for my answers before you write the full response.',
      );
    return parts.join('\n\n');
  }
  // Vague version: the template's curated one-liner, or the first sentence of the user's own objective.
  function vagueText() {
    const t = templateById(state.tpl);
    const o = val('objective');
    if (t && !t.blank && o === t.objective) return t.vague;
    if (!o) return '';
    const first = o
      .split(/(?<=[.!?])\s/)[0]
      .replace(/\s+(so|so that|for|because)\s.*$/i, '')
      .replace(/[.!?]?$/, '.');
    return first;
  }
  const filledReq = () => [val('objective'), val('context'), state.format].filter(Boolean).length;
  const isEmpty = () =>
    !val('role') && !val('objective') && !val('context') && !constraintList().length && !state.format;

  // "Make it stronger": transparent rules, each with a one-click fix. Based on common advice in vendor
  // prompting guides (context and why, examples, permission to say "not sure", say what to do).
  const DONT_CHIP = "Don't invent facts or figures";
  const NEGATIVE = /^\s*(don'?t|do not|never|avoid)\b/i;
  const UNSURE = "If you're not sure or something is missing, say so instead of guessing.";
  function tips() {
    const out = [];
    const o = val('objective'),
      c = val('context'),
      cl = constraintList();
    if (!o && !c) return out;
    if (o && o.split(/\s+/).length < 6)
      out.push({
        act: 'obj',
        t: 'Say what a good result looks like',
        d: 'Your objective is very short.',
        b: 'Improve it',
      });
    if (c && c.split(/\s+/).length < 12)
      out.push({
        act: 'ctx',
        t: 'Add more context',
        d: 'Who is the audience, and what do they already know?',
        b: 'Add context',
      });
    if (c && !/\b(because|so|goal|purpose|in order to|why|aim)\b/i.test(c + ' ' + o))
      out.push({
        act: 'why',
        t: 'Explain why',
        d: 'Knowing the purpose helps the AI make better choices.',
        b: 'Add the goal',
      });
    if (!val('example') && fieldEx.hidden)
      out.push({
        act: 'example',
        t: 'Show one example',
        d: 'One example of a good answer often works better than more rules.',
        b: 'Add example',
      });
    if (state.chips.has(DONT_CHIP))
      out.push({
        act: 'dont',
        t: 'Say what to do, not what not to do',
        d: `Swap "${DONT_CHIP}" for a positive instruction.`,
        b: 'Rewrite it',
      });
    const neg = val('constraints')
      .split('\n')
      .find(l => NEGATIVE.test(l));
    if (neg)
      out.push({
        act: 'neg',
        t: 'Say what to do instead',
        d: `"${neg.trim().slice(0, 60)}" tells the AI what to avoid. Describe the result you want.`,
        b: 'Edit it',
      });
    if (!cl.some(x => x === UNSURE))
      out.push({
        act: 'unsure',
        t: 'Allow "I\'m not sure"',
        d: 'Gives the AI permission to flag gaps instead of guessing.',
        b: 'Add it',
      });
    if (!cl.length)
      out.push({
        act: 'limit',
        t: 'Set a length',
        d: 'Without a limit, answers often run long.',
        b: 'Add 200-word limit',
      });
    if (!val('role'))
      out.push({ act: 'role', t: 'Give it a role', d: 'A role sets the right expertise and tone.', b: 'Add a role' });
    return out;
  }
  const focusEnd = el => {
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  };
  const addConstraint = line => {
    f.constraints.value = (val('constraints') ? val('constraints') + '\n' : '') + line;
  };
  // Each fix changes the fields, then returns the status message and, if needed, the field to continue in.
  const TIP_FIXES = {
    obj: () => ({ msg: 'Add who it is for and what "good" looks like.', target: f.objective }),
    ctx: () => ({ msg: 'Tap an idea under Context, or write your own.', target: f.context }),
    why: () => {
      f.context.value = val('context') + ' The goal is ';
      return { msg: 'Finish the sentence: the goal is…', target: f.context };
    },
    example: () => {
      fieldEx.hidden = false;
      return { msg: 'Example field added.', target: f.example };
    },
    dont: () => {
      state.chips.delete(DONT_CHIP);
      addConstraint('Only use facts and figures from the material I provide.');
      syncChips();
      return { msg: 'Rewritten as a positive instruction.' };
    },
    unsure: () => {
      addConstraint(UNSURE);
      return { msg: 'Added: permission to say "not sure".' };
    },
    limit: () => {
      state.chips.add('Keep it under 200 words');
      syncChips();
      return { msg: 'Added a 200-word limit.' };
    },
    role: () => {
      f.role.value = ideasFor().role[0];
      return { msg: `Role set to "${val('role')}". Change it any time.` };
    },
  };
  function selectNegativeConstraint() {
    const text = f.constraints.value,
      line = text.split('\n').find(l => NEGATIVE.test(l)),
      start = text.indexOf(line);
    f.constraints.focus();
    f.constraints.setSelectionRange(start, start + line.length);
    status('Selected. Rewrite it as what you want instead.');
  }
  function applyTip(act) {
    if (act === 'neg') {
      selectNegativeConstraint();
      return;
    }
    const { msg, target } = TIP_FIXES[act]();
    render();
    markIdeas();
    status(msg, 'ok');
    if (target) focusEnd(target);
    else $('#tips-h').focus();
  }

  function render() {
    renderMeter();
    renderPreview();
    renderTips();
    $('#banner').classList.toggle('show', state.edited);
    if (val('example')) fieldEx.hidden = false;
    if (state.triedCopy) validate();
  }
  function renderMeter() {
    const isVague = state.view === 'vague';
    const shown = isVague ? blocks().map(([n]) => [n, n === 'Objective' && !!vagueText()]) : blocks();
    $('#meter').innerHTML = shown
      .map(
        ([n, on]) =>
          `<span class="${on ? 'on' : ''}">${n}<span class="vh">${on ? ' included' : ' missing'}</span></span>`,
      )
      .join('');
    $('#req-count').textContent = `${filledReq()} of 3`;
  }
  function vagueHtml() {
    const v = vagueText();
    if (!v)
      return `<div class="empty"><b>Nothing to compare yet</b><p>Choose a starting point or write an objective, then switch here to see the vague version of the same request.</p></div>`;
    const missing = blocks()
      .filter(([n, on]) => on && n !== 'Objective')
      .map(([n]) => n.toLowerCase());
    const list = missing.join(', ').replace(/, ([^,]*)$/, ' and $1');
    const note = missing.length
      ? `Compared with yours, it leaves out the ${list}, so the model has to guess ${missing.length === 1 ? 'it' : 'them'}.`
      : 'Add context, constraints or a format to your version to see the difference.';
    return `<span class="vague-label">Vague version</span>${esc(v)}\n\n<span class="vague-note">This is how the same request often starts. ${note} Switch back to <b>Yours</b> to compare.</span>`;
  }
  const EMPTY_PREVIEW = `<div class="empty"><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="6" width="108" height="68" rx="8"/><path d="M20 24h40M20 36h70M20 48h56M20 60h30"/></svg><b>Your prompt appears here</b><p>Choose a starting point above, or fill in the fields. The prompt builds as you type.</p></div>`;
  function renderPreview() {
    const pre = $('#pre'),
      edit = $('#edit');
    $('#out').classList.toggle('is-vague', state.view === 'vague');
    if (state.view === 'vague') pre.innerHTML = vagueHtml();
    else if (state.edited) pre.textContent = edit.value;
    else pre.innerHTML = isEmpty() ? EMPTY_PREVIEW : assemble(true);
    if (!state.edited) edit.value = currentText();
    const text = currentText();
    const words = text.split(/\s+/).filter(Boolean).length;
    $('#count').textContent = `${words} word${words === 1 ? '' : 's'} · ${text.length} characters`;
  }
  function renderTips() {
    const list = state.edited ? [] : tips();
    const started = !state.edited && (val('objective') || val('context'));
    $('#tips').innerHTML =
      list
        .map(
          x =>
            `<li><span><b>${x.t}</b>${esc(x.d)}</span><button type="button" class="btn btn-sm" data-act="${x.act}">${x.b}</button></li>`,
        )
        .join('') +
      (started
        ? `<li class="test"><span><b>Then test it</b>Paste it into two new chats and compare the answers. Change one thing at a time, and keep the version that works.</span></li>`
        : '');
    $('#tips-h').hidden = !started;
    $('#tips-n').textContent = list.length
      ? `${list.length} suggestion${list.length === 1 ? '' : 's'}`
      : 'Looks well structured';
  }
  const currentText = () => (state.edited ? $('#edit').value.trim() : isEmpty() ? '' : assemble(false));

  function validate() {
    const miss = [];
    [
      ['objective', !val('objective')],
      ['context', !val('context')],
      ['format', !state.format],
    ].forEach(([k, bad]) => {
      $(`[data-f="${k}"]`).classList.toggle('has-error', bad);
      if (k !== 'format') f[k].setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) miss.push(k);
    });
    return miss;
  }

  function clearErrors() {
    $$('.field').forEach(el => el.classList.remove('has-error'));
    Object.values(f).forEach(el => el.removeAttribute('aria-invalid'));
  }

  // msg is HTML: only pass fixed text or our own template content, never what the visitor typed.
  function status(msg, kind = '') {
    const s = $('#status');
    s.className = `status ${kind}`;
    s.innerHTML = msg;
  }

  function renderIdeas() {
    const set = ideasFor();
    $$('.ideas').forEach(box => {
      const k = box.dataset.for,
        list = set[k] || [];
      const lbl = {
        role: 'Ideas',
        objective: state.tpl && set !== IDEAS.any ? 'Or try' : 'Start with',
        context: 'Add',
      }[k];
      box.innerHTML =
        `<span class="ideas-l" aria-hidden="true">${lbl}</span>` +
        list.map(t => `<button type="button" class="idea" data-k="${k}">${esc(t)}</button>`).join('');
    });
    markIdeas();
  }
  function markIdeas() {
    $$('.idea').forEach(b => {
      const v = f[b.dataset.k].value,
        t = b.textContent;
      const used = b.dataset.k === 'role' ? v.trim() === t : !t.includes('…') && v.includes(t);
      b.classList.toggle('used', used);
      b.setAttribute('aria-pressed', String(used));
    });
  }
  function useIdea(b) {
    const k = b.dataset.k,
      el = f[k],
      t = b.textContent;
    if (k === 'role') el.value = el.value.trim() === t ? '' : t;
    else if (t.includes('…')) {
      const stub = t.split('…')[0];
      el.value = (el.value.trim() ? el.value.trim() + (k === 'objective' ? ' ' : '\n') : '') + stub;
    } else if (el.value.includes(t))
      el.value = el.value
        .replace(t, '')
        .replace(/\n{2,}/g, '\n')
        .trim();
    else if (k === 'objective') el.value = t + '.';
    else el.value = (el.value.trim() ? el.value.trim() + '\n' : '') + t;
    el.dispatchEvent(new Event('input'));
    if (t.includes('…')) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }
  function showNext() {
    const list = [...(FOLLOW_UPS[state.tpl] || []), ...FOLLOW_UPS.any].slice(0, 3);
    $('#next-list').innerHTML = list
      .map(
        t =>
          `<li><span>${esc(t)}</span><button type="button" class="btn btn-sm" data-next="${esc(t)}">Copy</button></li>`,
      )
      .join('');
    $('#next').hidden = false;
  }
  // Share link: the prompt lives only in the link's #fragment, which browsers never send to the server.
  const enc = o => {
    const bytes = new TextEncoder().encode(JSON.stringify(o));
    return btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  };
  const dec = s => {
    const binary = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
  };
  async function share() {
    if (isEmpty()) {
      status('Fill in at least one field before sharing.', 'bad');
      return;
    }
    const o = {
      t: state.tpl,
      r: f.role.value,
      o: f.objective.value,
      c: f.context.value,
      k: f.constraints.value,
      x: f.example.value,
      ch: [...state.chips],
      fm: state.format,
      a: ask.checked,
    };
    const url = location.origin + location.pathname + '#p=' + enc(o);
    const note =
      'The link contains your prompt text, so share it only with people who should see it. Nothing is stored on a server.';
    try {
      await navigator.clipboard.writeText(url);
      status(`${ico('check')} Link copied. ${note}`, 'ok');
    } catch {
      status(
        `Copy the link below. ${note}<input class="share-out" id="share-out" readonly aria-label="Share link">`,
        '',
      );
      const i = $('#share-out');
      i.value = url;
      i.focus();
      i.select();
    }
  }
  function loadShared() {
    const m = location.hash.match(/^#p=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    try {
      const o = dec(m[1]);
      const str = v => (typeof v === 'string' ? v.slice(0, 2000) : '');
      state.tpl = TEMPLATES.some(t => t.id === o.t) ? o.t : null;
      f.role.value = str(o.r);
      f.objective.value = str(o.o);
      f.context.value = str(o.c);
      f.constraints.value = str(o.k);
      f.example.value = str(o.x);
      state.chips = new Set((Array.isArray(o.ch) ? o.ch : []).filter(c => CONSTRAINTS.includes(c)));
      state.format = FORMATS.includes(o.fm) ? o.fm : '';
      ask.checked = o.a === true;
      fieldEx.hidden = !val('example');
      syncChips();
      renderTemplates();
      renderIdeas();
      status('Opened a shared prompt. Change anything you like.', 'ok');
    } catch {
      status('This share link could not be opened. It may be incomplete.', 'bad');
    }
  }
  function applyTemplate(id) {
    const t = templateById(id);
    state.tpl = id;
    state.edited = false;
    state.triedCopy = false;
    state.view = 'mine';
    markTemplate();
    f.role.value = t.role || '';
    f.objective.value = t.objective || '';
    f.context.value = t.context || '';
    f.constraints.value = t.custom || '';
    f.example.value = '';
    state.chips = new Set(t.constraints || []);
    state.format = t.format || '';
    fieldEx.hidden = !val('example');
    $('#next').hidden = true;
    syncChips();
    renderIdeas();
    setView('mine');
    setEditing(false);
    clearErrors();
    status(t.blank ? 'Fields cleared. Start with the objective.' : `Loaded “${t.name}”. Change anything you like.`);
    render();
    if (t.blank) f.objective.focus();
  }
  function syncChips() {
    $$('#chips .chip').forEach(b => b.setAttribute('aria-pressed', String(state.chips.has(b.textContent))));
    $$('#formats .chip').forEach(b => {
      const on = b.textContent === state.format;
      b.setAttribute('aria-checked', String(on));
    });
    const fs = $$('#formats .chip');
    const sel = fs.find(b => b.getAttribute('aria-checked') === 'true');
    fs.forEach(b => (b.tabIndex = b === (sel || fs[0]) ? 0 : -1));
  }
  function setView(v) {
    state.view = v;
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    if (v === 'vague') setEditing(false);
    render();
  }
  function setEditing(on) {
    const out = $('#out');
    const b = $('#editBtn');
    if (on) {
      if (state.view === 'vague') setView('mine');
      $('#edit').value = currentText();
      out.classList.add('editing');
      b.setAttribute('aria-pressed', 'true');
      b.querySelector('span').textContent = 'Done editing';
      $('#edit').focus();
    } else {
      out.classList.remove('editing');
      b.setAttribute('aria-pressed', 'false');
      b.querySelector('span').textContent = 'Edit text';
    }
  }

  async function copy() {
    state.triedCopy = true;
    if (state.view === 'vague') setView('mine');
    const miss = state.edited ? [] : validate();
    const restoreLabels = () =>
      ['#copy', '#copy2'].forEach(s => {
        const b = $(s);
        if (b.dataset.label) b.innerHTML = b.dataset.label;
      });
    restoreLabels();
    if (miss.length) {
      const names = { objective: 'Objective', context: 'Context', format: 'Output format' };
      status(`${ico('alert')} Fill in ${miss.map(m => names[m]).join(', ')} before copying.`, 'bad');
      const first = miss[0];
      (first === 'format' ? $('#formats .chip') : f[first]).focus();
      return;
    }
    const text = currentText();
    if (!text) {
      status('There is no text to copy yet.', 'bad');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      status(`${ico('check')} Copied. Paste it into the AI tool you use.`, 'ok');
      showNext();
      ['#copy', '#copy2'].forEach(s => {
        const b = $(s);
        b.dataset.label ??= b.innerHTML;
        b.innerHTML = `${ico('check')} Copied`;
        setTimeout(() => (b.innerHTML = b.dataset.label), 2200);
      });
    } catch {
      setEditing(true);
      $('#edit').select();
      status(`${ico('alert')} Your browser blocked copying. The text is selected: press Ctrl+C (⌘C on Mac).`, 'bad');
    }
  }

  const markTemplate = () =>
    $$('.tpl').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === state.tpl)));
  const snapshot = () => ({
    tpl: state.tpl,
    chips: new Set(state.chips),
    format: state.format,
    edited: state.edited,
    editText: $('#edit').value,
    ask: ask.checked,
    exampleHidden: fieldEx.hidden,
    values: Object.fromEntries(Object.entries(f).map(([k, el]) => [k, el.value])),
  });
  function restore(saved) {
    Object.entries(saved.values).forEach(([k, v]) => {
      f[k].value = v;
    });
    ask.checked = saved.ask;
    fieldEx.hidden = saved.exampleHidden;
    Object.assign(state, { tpl: saved.tpl, chips: new Set(saved.chips), format: saved.format, edited: saved.edited });
    $('#edit').value = saved.editText;
    markTemplate();
    renderIdeas();
    syncChips();
    render();
    status('Restored.', 'ok');
  }
  function reset() {
    if (isEmpty() && !state.edited) {
      status('Nothing to clear yet.');
      return;
    }
    const saved = snapshot();
    Object.values(f).forEach(el => {
      el.value = '';
    });
    ask.checked = false;
    fieldEx.hidden = true;
    Object.assign(state, { tpl: null, chips: new Set(), format: '', edited: false, triedCopy: false });
    markTemplate();
    clearErrors();
    renderIdeas();
    syncChips();
    setEditing(false);
    setView('mine');
    status('All fields cleared. <button type="button" class="link-btn" id="undo">Undo</button>');
    $('#undo').addEventListener('click', () => restore(saved));
  }

  // ---------- Events ----------
  // Enter in the Role field would submit the form: reload the page and put the prompt in the URL.
  $('#form').addEventListener('submit', e => e.preventDefault());
  $('#tpls').addEventListener('click', e => {
    const b = e.target.closest('.tpl');
    if (b) applyTemplate(b.dataset.id);
  });
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-area]');
    if (!b) return;
    area = b.dataset.area;
    renderTemplates();
    const n = $('#tpls').children.length - 1; // without "Start from scratch"
    status(`${n} template${n === 1 ? '' : 's'} in ${AREAS[area]}.`, '');
    $(`[data-area="${area}"]`).focus();
  });
  $('#share').addEventListener('click', share);
  $('#next-list').addEventListener('click', async e => {
    const b = e.target.closest('[data-next]');
    if (!b) return;
    try {
      await navigator.clipboard.writeText(b.dataset.next);
      b.textContent = 'Copied';
      setTimeout(() => (b.textContent = 'Copy'), 2000);
    } catch {
      status('Your browser blocked copying. Select the text and press Ctrl+C (⌘C on Mac).', 'bad');
    }
  });
  Object.values(f).forEach(el =>
    el.addEventListener('input', () => {
      if (state.view === 'vague') setView('mine');
      else render();
    }),
  );
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    const t = b.textContent;
    if (!state.chips.delete(t)) state.chips.add(t);
    syncChips();
    render();
  });
  $('#formats').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    state.format = state.format === b.textContent ? '' : b.textContent;
    syncChips();
    render();
  });
  $('#formats').addEventListener('keydown', e => {
    const fs = $$('#formats .chip');
    const i = fs.indexOf(document.activeElement);
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d || i < 0) return;
    e.preventDefault();
    const n = fs[(i + d + fs.length) % fs.length];
    state.format = n.textContent;
    syncChips();
    n.focus();
    render();
  });
  $$('.seg button').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#editBtn').addEventListener('click', () => setEditing($('#editBtn').getAttribute('aria-pressed') !== 'true'));
  $('#edit').addEventListener('input', () => {
    state.edited = true;
    render();
  });
  $('#rebuild').addEventListener('click', () => {
    state.edited = false;
    setEditing(false);
    render();
    status('Rebuilt from the fields. Your direct edits were replaced.');
  });
  $('#copy').addEventListener('click', copy);
  $('#copy2').addEventListener('click', copy);
  $('#reset').addEventListener('click', reset);
  $$('.ideas').forEach(box =>
    box.addEventListener('click', e => {
      const b = e.target.closest('.idea');
      if (b) useIdea(b);
    }),
  );
  Object.values(f).forEach(el => el.addEventListener('input', markIdeas));
  ask.addEventListener('change', render);
  $('#tips').addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b) applyTip(b.dataset.act);
  });
  renderTemplates();
  renderIdeas();
  loadShared();
  render();
})();
