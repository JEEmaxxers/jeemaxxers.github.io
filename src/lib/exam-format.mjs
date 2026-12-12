/**
 * What each exam's paper actually looks like, and how it is marked.
 *
 * The simulator is only worth sitting if it matches the real thing, so the shape of every paper
 * lives here in one place: the sections, how many questions of which type, the duration, and the
 * marking. A JEE Advanced question carries its own paper's scheme in the data (the negative is −2
 * up to 2025 and −1 from 2026, and the partial-credit tiers differ by section), so for that exam
 * these numbers are only the fallback for a question that somehow has none.
 */

/** Per-exam fallback marking, used when a question carries no scheme of its own. */
export const DEFAULT_MARKING = {
  "jee-main": { full: 4, wrong: -1, partial: [] },
  "jee-advanced": { full: 4, wrong: -2, partial: [[3, 3], [2, 2], [1, 1]] },
  "mht-cet": { full: 1, wrong: 0, partial: [] },
};

/** MHT-CET marks a Mathematics question 2 and the others 1, with no negative anywhere. */
export const CET_SUBJECT_MARKS = { mat: 2, phy: 1, che: 1 };

export const EXAM_FORMAT = {
  "jee-main": {
    name: "JEE Main",
    minutes: 180,
    totalMarks: 300,
    note: "Three subjects, 25 questions each: 20 multiple-choice and 5 numerical. Every question is compulsory, +4 for a correct answer and −1 for a wrong one.",
    sections: [
      { subject: "phy", name: "Physics", groups: [{ format: "single", count: 20 }, { format: "numerical", count: 5 }] },
      { subject: "che", name: "Chemistry", groups: [{ format: "single", count: 20 }, { format: "numerical", count: 5 }] },
      { subject: "mat", name: "Mathematics", groups: [{ format: "single", count: 20 }, { format: "numerical", count: 5 }] },
    ],
  },
  "jee-advanced": {
    name: "JEE Advanced",
    minutes: 180,
    totalMarks: 180,
    note: "One paper of three subjects. The real paper mixes single-correct, multiple-correct and numerical sections, and each section carries its own marking scheme — including partial credit on the multiple-correct questions.",
    sections: [
      { subject: "phy", name: "Physics", groups: [{ format: "single", count: 6 }, { format: "multi", count: 6 }, { format: "numerical", count: 6 }] },
      { subject: "che", name: "Chemistry", groups: [{ format: "single", count: 6 }, { format: "multi", count: 6 }, { format: "numerical", count: 6 }] },
      { subject: "mat", name: "Mathematics", groups: [{ format: "single", count: 6 }, { format: "multi", count: 6 }, { format: "numerical", count: 6 }] },
    ],
  },
  "mht-cet": {
    name: "MHT-CET",
    minutes: 180,
    totalMarks: 200,
    note: "Physics and Chemistry carry 50 questions each at 1 mark, Mathematics 50 questions at 2 marks. There is no negative marking, so the clock is the only enemy.",
    sections: [
      { subject: "phy", name: "Physics", groups: [{ format: "single", count: 50 }] },
      { subject: "che", name: "Chemistry", groups: [{ format: "single", count: 50 }] },
      { subject: "mat", name: "Mathematics", groups: [{ format: "single", count: 50 }] },
    ],
  },
};

/** How many questions a faithful full mock needs, by section. */
export function fullMockNeeds(exam) {
  const f = EXAM_FORMAT[exam];
  const need = {};
  for (const s of f.sections)
    for (const g of s.groups) need[`${s.subject}:${g.format}`] = (need[`${s.subject}:${g.format}`] || 0) + g.count;
  return need;
}

/**
 * Whether the published pool can fill a full mock without repeating a question.
 * `have` is a map of "subject:format" → count. Returns { ok, short: [...] } so the page can say
 * exactly what is missing rather than a bare "coming soon".
 */
export function fullMockReady(exam, have) {
  const need = fullMockNeeds(exam);
  const short = [];
  for (const [k, n] of Object.entries(need)) {
    const got = have[k] || 0;
    if (got < n) short.push({ key: k, need: n, have: got });
  }
  return { ok: short.length === 0, short };
}

export const SUBJECT_NAME = { phy: "Physics", che: "Chemistry", mat: "Mathematics" };
export const FORMAT_NAME = { single: "single-correct", multi: "multiple-correct", numerical: "numerical", matrix: "matching", paragraph: "paragraph" };
