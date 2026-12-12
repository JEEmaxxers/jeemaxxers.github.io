/**
 * The test builder's form logic: show the fields the chosen mode needs, keep the reader from asking
 * for more questions than exist, and hand the choice to the runner as a plain URL.
 *
 * The URL is the whole handover (?m=chapter&c=phy.kinematics&n=20&t=25), so a test can be
 * bookmarked, shared or re-run from a result page without any state travelling with it.
 */
const form = document.getElementById("builder");
if (form) {
  const $ = (s) => form.querySelector(s) || document.querySelector(s);
  const countEl = document.getElementById("count");
  const minutesEl = document.getElementById("minutes");
  const avail = document.getElementById("avail");
  const exam = location.pathname.split("/").filter(Boolean)[0];

  const mode = () => form.querySelector('input[name="mode"]:checked')?.value || "subject";
  const chapters = () => [...form.querySelectorAll('input[name="chapter"]:checked')];
  const subject = () => form.querySelector('input[name="subject"]:checked')?.value || "";

  /** How many questions the current selection can actually supply. */
  function available() {
    if (mode() === "chapter" || mode() === "custom")
      return chapters().reduce((a, c) => a + Number(c.dataset.count || 0), 0);
    if (mode() === "subject") {
      const box = form.querySelector(`input[name="subject"][value="${subject()}"]`)?.closest("label");
      const m = box?.textContent.match(/\(([\d,]+)\)/);
      return m ? Number(m[1].replace(/,/g, "")) : 0;
    }
    return Infinity;
  }

  function sync() {
    const m = mode();
    document.getElementById("f-subject").hidden = m !== "subject";
    document.getElementById("f-chapters").hidden = m !== "chapter" && m !== "custom";
    const lengthFields = [countEl, minutesEl];
    for (const f of lengthFields) f.disabled = m === "full";

    // A chapter test is one chapter: keep the last tick only.
    if (m === "chapter" && chapters().length > 1) {
      const keep = chapters().pop();
      for (const c of chapters()) if (c !== keep) c.checked = false;
    }

    const have = available();
    if (m === "full") {
      avail.textContent = "The full paper sets its own length and clock.";
    } else if (!Number.isFinite(have) || have === 0) {
      avail.textContent = m === "subject" ? "" : "Pick at least one chapter.";
    } else {
      if (Number(countEl.value) > have) countEl.value = String(have);
      countEl.max = String(have);
      avail.textContent = `${have} question${have === 1 ? "" : "s"} available in this selection.`;
    }
    document.getElementById("start").disabled =
      m !== "full" && m !== "subject" && chapters().length === 0;
  }

  form.addEventListener("change", sync);
  form.addEventListener("input", sync);
  sync();

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const m = mode();
    const q = new URLSearchParams({ m });
    if (m !== "full") {
      q.set("n", String(Math.max(5, Math.min(Number(countEl.value) || 20, available()))));
      q.set("t", String(Math.max(5, Number(minutesEl.value) || 25)));
      if (m === "subject") q.set("s", subject());
      else q.set("c", chapters().map((c) => c.value).join(","));
    }
    location.href = `/${exam}/test-simulator/run/?${q.toString()}`;
  });
}
