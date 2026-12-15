/**
 * Build provisional groups of up to three students, preferring distinct
 * teacher-confirmed approach tags within each group.
 *
 * This is a transparent heuristic, not a learning-science diagnosis.
 * Missing/"Not reviewed" tags are treated as unknown, never inferred.
 */
export function suggestGroups(students, maxGroupSize = 3) {
  if (!Number.isInteger(maxGroupSize) || maxGroupSize < 1) {
    throw new RangeError('maxGroupSize must be a positive integer');
  }

  const pool = [...students].sort((a, b) => {
    const aTag = a.approach && a.approach !== 'Not reviewed' ? a.approach : 'zzz';
    const bTag = b.approach && b.approach !== 'Not reviewed' ? b.approach : 'zzz';
    return aTag.localeCompare(bTag);
  });

  const groups = [];
  while (pool.length > 0) {
    const group = [];
    const seen = new Set();

    while (group.length < maxGroupSize && pool.length > 0) {
      const index = pool.findIndex(student => {
        const tag = student.approach && student.approach !== 'Not reviewed'
          ? student.approach
          : null;
        return tag === null || !seen.has(tag);
      });
      const [student] = pool.splice(index < 0 ? 0 : index, 1);
      group.push(student);

      if (student.approach && student.approach !== 'Not reviewed') {
        seen.add(student.approach);
      }
    }

    groups.push(group);
  }

  return groups;
}
