import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCalendar} from '../scripts/validate-content.mjs';

const load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

test('shipped calendars are valid', () => {
  assert.deepEqual(validateCalendar(load('content/shorts.json'), 'shorts'), []);
  assert.deepEqual(validateCalendar(load('content/longs.json'), 'longs'), []);
});

test('duplicate days are caught', () => {
  const cal = {startDate: '2026-01-01', days: [
    {day: 1, hook: 'a', lines_hi: ['x']}, {day: 1, hook: 'b', lines_hi: ['y']}]};
  assert.ok(validateCalendar(cal).some((e) => e.includes('duplicate')));
});

test('a reviewed block without a source is caught', () => {
  const cal = {startDate: '2026-01-01', days: [
    {day: 1, hook: 'a', lines_hi: ['x'], reviewed: {date: '2026-01-01'}}]};
  assert.ok(validateCalendar(cal).some((e) => e.includes('needs a source')));
});

test('a bad start date is caught', () => {
  assert.ok(validateCalendar({startDate: 'soon', days: []}).length > 0);
});

test('project config has the fields the publisher needs', () => {
  const cfg = load('config/project.json');
  for (const k of ['instagramAccount', 'instagramWorkerBase', 'timezone']) assert.ok(cfg[k], k);
});
