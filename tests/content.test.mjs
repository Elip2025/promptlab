// Content checks for the template library. Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = f => readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8');
const { CONSTRAINTS, FORMATS, TEMPLATES, AREAS, POPULAR, FOLLOW_UPS } = vm.runInNewContext(
  `${read('templates')};${read('follow-ups')};({ CONSTRAINTS, FORMATS, TEMPLATES, AREAS, POPULAR, FOLLOW_UPS })`,
);
const FILLED = TEMPLATES.filter(t => !t.blank);

test('template ids are unique, with one blank starting point at the end', () => {
  assert.equal(new Set(TEMPLATES.map(t => t.id)).size, TEMPLATES.length);
  assert.equal(TEMPLATES.length - FILLED.length, 1);
  assert.ok(TEMPLATES.at(-1).blank);
});

test('every template fills the required blocks and has a vague version to compare', () => {
  for (const t of FILLED)
    for (const k of ['name', 'desc', 'vague', 'role', 'objective', 'context', 'format'])
      assert.ok(t[k]?.trim(), `${t.id}: ${k}`);
});

test('templates only use constraints and formats that exist in the interface', () => {
  for (const t of FILLED) {
    assert.ok(FORMATS.includes(t.format), `${t.id}: ${t.format}`);
    for (const c of t.constraints || []) assert.ok(CONSTRAINTS.includes(c), `${t.id}: ${c}`);
  }
});

test('the structured version is longer and more specific than the vague one', () => {
  for (const t of FILLED) assert.ok(t.objective.length > t.vague.length, t.id);
});

test('every template has a known area and its own follow-up prompts', () => {
  for (const t of FILLED) {
    assert.ok(AREAS[t.area], `${t.id}: area ${t.area}`);
    assert.ok(FOLLOW_UPS[t.id]?.length, `${t.id}: no follow-ups`);
  }
  const ids = new Set(TEMPLATES.map(t => t.id));
  for (const id of [...POPULAR, ...Object.keys(FOLLOW_UPS)])
    assert.ok(id === 'any' || ids.has(id), `unknown template ${id}`);
});
