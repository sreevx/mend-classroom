import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestGroups } from '../src/grouping.js';

const student = (id, approach = 'Not reviewed') => ({ id, approach });

function flatten(groups) {
  return groups.flat();
}

test('returns no groups for an empty class', () => {
  assert.deepEqual(suggestGroups([]), []);
});

test('keeps every student exactly once and caps groups at three', () => {
  const students = Array.from({ length: 8 }, (_, i) => student(`S${i + 1}`));
  const groups = suggestGroups(students);

  assert.equal(flatten(groups).length, students.length);
  assert.deepEqual(
    flatten(groups).map(s => s.id).sort(),
    students.map(s => s.id).sort()
  );
  assert.ok(groups.every(group => group.length >= 1 && group.length <= 3));
  assert.deepEqual(groups.map(group => group.length), [3, 3, 2]);
});

test('mixes distinct confirmed approaches when enough are available', () => {
  const students = [
    student('A1', 'Break apart tens and ones'),
    student('A2', 'Break apart tens and ones'),
    student('B1', 'Regroup a ten into ones'),
    student('B2', 'Regroup a ten into ones'),
    student('C1', 'Use a number line'),
    student('C2', 'Use a number line')
  ];
  const groups = suggestGroups(students);

  assert.equal(groups.length, 2);
  for (const group of groups) {
    const tags = group.map(s => s.approach);
    assert.equal(new Set(tags).size, tags.length);
  }
});

test('does not invent approach tags for unreviewed responses', () => {
  const students = [
    student('A1', 'Break apart tens and ones'),
    student('A2'),
    student('B1', 'Regroup a ten into ones'),
    student('B2')
  ];
  const before = structuredClone(students);
  const groups = suggestGroups(students);

  assert.deepEqual(students, before);
  assert.deepEqual(flatten(groups).map(s => s.approach), [
    ...students
  ].sort((a, b) => {
    const aTag = a.approach && a.approach !== 'Not reviewed' ? a.approach : 'zzz';
    const bTag = b.approach && b.approach !== 'Not reviewed' ? b.approach : 'zzz';
    return aTag.localeCompare(bTag);
  }).map(s => s.approach));
  assert.ok(flatten(groups).filter(s => !s.approach || s.approach === 'Not reviewed').length === 2);
});

test('allows smaller groups when there are fewer than three students', () => {
  assert.deepEqual(suggestGroups([student('S1'), student('S2')]).map(g => g.length), [2]);
});

test('rejects an invalid maximum group size', () => {
  assert.throws(() => suggestGroups([student('S1')], 0), RangeError);
});
