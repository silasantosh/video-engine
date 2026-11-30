// Checks the content calendars. No network, no credits. Exit 1 on any problem.
import fs from 'node:fs';

export function validateCalendar(cal, name = 'calendar') {
  const errors = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cal.startDate ?? '')) errors.push(`${name}: startDate must be YYYY-MM-DD`);
  if (!Array.isArray(cal.days) || cal.days.length === 0) {
    errors.push(`${name}: days must be a non-empty list`);
    return errors;
  }
  const seen = new Set();
  for (const d of cal.days) {
    const tag = `${name} day ${d.day}`;
    if (!Number.isInteger(d.day) || d.day < 1) errors.push(`${name}: bad day number ${d.day}`);
    if (seen.has(d.day)) errors.push(`${tag}: duplicate day`);
    seen.add(d.day);
    if (!d.hook || typeof d.hook !== 'string') errors.push(`${tag}: missing hook`);
    if (!Array.isArray(d.lines_hi) || d.lines_hi.length === 0) errors.push(`${tag}: missing lines_hi`);
    if (d.reviewed && !d.reviewed.source) errors.push(`${tag}: reviewed block needs a source`);
    if (d.visualApproved && !d.reviewed) errors.push(`${tag}: visualApproved without reviewed`);
  }
  return errors;
}

if (process.argv[1] && process.argv[1].endsWith('validate-content.mjs')) {
  let errors = [];
  for (const f of ['content/shorts.json', 'content/longs.json']) {
    errors = errors.concat(validateCalendar(JSON.parse(fs.readFileSync(f, 'utf8')), f));
  }
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log('Content OK');
}
