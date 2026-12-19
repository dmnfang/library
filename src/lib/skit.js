// Skits are stored as an open-ended list of lines: [{ speaker: 'A', text: '...' }, ...]
// Older skits only have the four fixed columns (question, scaffold, question2, scaffold2),
// which are read as A, B, A, B.

export function getSkitLines(q) {
  if (Array.isArray(q.lines) && q.lines.length > 0) {
    return q.lines.map(l => ({ speaker: l.speaker ?? '', text: l.text ?? '' }))
  }
  return [
    { speaker: 'A', text: q.question || '' },
    { speaker: 'B', text: q.scaffold || '' },
    { speaker: 'A', text: q.question2 || '' },
    { speaker: 'B', text: q.scaffold2 || '' },
  ].filter(l => l.text.trim() !== '')
}

// A line that still has a blank for the students to fill in
export const hasBlank = (text) => /\.\.\.|…|_{2,}/.test(text || '')

// Speaker to suggest for a newly added line: keeps A/B alternating, otherwise repeats
export function nextSpeaker(lines) {
  const last = (lines[lines.length - 1]?.speaker || '').trim().toUpperCase()
  if (last === 'A') return 'B'
  if (last === 'B') return 'A'
  return last || 'A'
}
