export const SITE = {
  name: "JEE MAXXERS",
  tagline: "Data-driven JEE prep.",
  url: "https://jeemaxxers.github.io",
  youtube: "https://www.youtube.com/@JEEmaxxers",
  issues: "https://github.com/JEEmaxxers/jeemaxxers.github.io/issues/new",
  repo: "https://github.com/JEEmaxxers/jeemaxxers.github.io",
};
export const LABELS = {
  pyq: "Approximate, based on topic tagging.",
};

/* What we have actually checked a chapter list against, per exam, and when.
 *
 * This is a claim about accuracy, so it says only what was read from an official document. JEE Main
 * was checked line by line against the syllabus PDF the NTA links from jeemain.nta.nic.in. The JEE
 * Advanced 2027 syllabus had not been published when this was written — the page said "Coming soon"
 * — so that scoping is marked as unverified rather than dressed up. Update the date when you
 * re-check, and nothing else. */
export const SYLLABUS = {
  main: {
    verified: "12 December 2026",
    note: "Chapter scoping checked against the official NTA syllabus for JEE (Main) 2027.",
    href: "https://jeemain.nta.nic.in/",
    source: "jeemain.nta.nic.in",
  },
  adv: {
    verified: null,
    note: "IIT Delhi had not published the JEE (Advanced) 2027 syllabus when this was last checked, so chapter scoping follows the previous syllabus and is still being verified.",
    href: "https://jeeadv.ac.in/syllabus.html",
    source: "jeeadv.ac.in",
  },
  cet: {
    verified: null,
    note: "MHT-CET chapter scoping follows the State CET Cell's syllabus and is still being verified.",
    href: "https://cetcell.mahacet.org/",
    source: "cetcell.mahacet.org",
  },
};

/** The one-line syllabus caveat for an exam, with the date it was checked where there is one. */
export const syllabusNote = (tag) => {
  const s = SYLLABUS[tag];
  if (!s) return "";
  return s.verified ? `${s.note} Last checked ${s.verified}.` : s.note;
};
