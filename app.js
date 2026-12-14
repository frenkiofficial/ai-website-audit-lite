// Built by @frenkiofficial — https://github.com/frenkiofficial
const A_STATE = { preset: 0, passing: new Set(), copied: 0 };

function aScore(passing) {
  return AUDIT_DATA.checks.reduce((sum, c) => sum + (passing.has(c.id) ? c.weight : 0), 0);
}
function aGrade(score) {
  if (score >= 90) return "A · Excellent";
  if (score >= 75) return "B · Good";
  if (score >= 60) return "C · Fair";
  if (score >= 40) return "D · Weak";
  return "F · Critical";
}
function aFindings(passing) {
  return AUDIT_DATA.checks.filter(c => !passing.has(c.id)).sort((x, y) => y.weight - x.weight);
}
function aLoadPreset(i) {
  A_STATE.preset = i;
  const failing = new Set(AUDIT_DATA.presets[i].failing);
  A_STATE.passing = new Set(AUDIT_DATA.checks.filter(c => !failing.has(c.id)).map(c => c.id));
}
function aReport() {
  const p = AUDIT_DATA.presets[A_STATE.preset];
  const score = aScore(A_STATE.passing);
  const lines = [
    "Website audit — " + p.name + " (" + p.url + ")",
    "Score: " + score + "/100 · " + aGrade(score),
    "",
    "Top fixes:"
  ];
  aFindings(A_STATE.passing).forEach((c, i) => lines.push((i + 1) + ". [" + c.cat + "] " + c.fix));
  if (!aFindings(A_STATE.passing).length) lines.push("None — every check passes.");
  return lines.join("\n");
}

function aRender() {
  const p = AUDIT_DATA.presets[A_STATE.preset];
  const score = aScore(A_STATE.passing);
  const findings = aFindings(A_STATE.passing);
  document.getElementById("statScore").textContent = score + " / 100";
  document.getElementById("statGrade").textContent = aGrade(score);
  document.getElementById("statPassed").textContent = A_STATE.passing.size + " of " + AUDIT_DATA.checks.length;
  document.getElementById("statGain").textContent = "+" + (100 - score) + " pts";
  document.getElementById("countLine").textContent =
    "Auditing " + p.name + " · " + p.url + " · " + p.type + " — " + findings.length + " finding" + (findings.length === 1 ? "" : "s") + " to fix.";

  const presets = document.getElementById("presets");
  presets.innerHTML = "";
  AUDIT_DATA.presets.forEach((preset, i) => {
    const b = document.createElement("button");
    b.className = "chip" + (i === A_STATE.preset ? " active" : "");
    b.textContent = preset.name;
    b.onclick = () => { aLoadPreset(i); aRender(); };
    presets.appendChild(b);
  });

  const box = document.getElementById("checks");
  box.innerHTML = "";
  let lastCat = "";
  AUDIT_DATA.checks.forEach(c => {
    if (c.cat !== lastCat) {
      lastCat = c.cat;
      const h = document.createElement("p");
      h.className = "cathead";
      h.textContent = c.cat;
      box.appendChild(h);
    }
    const ok = A_STATE.passing.has(c.id);
    const label = document.createElement("label");
    label.className = "check" + (ok ? "" : " fail");
    label.innerHTML = "";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = ok;
    input.setAttribute("aria-label", c.label);
    input.onchange = () => {
      if (input.checked) A_STATE.passing.add(c.id); else A_STATE.passing.delete(c.id);
      aRender();
    };
    const text = document.createElement("span");
    const b = document.createElement("b"); b.textContent = c.label;
    const small = document.createElement("small"); small.textContent = ok ? "Passing" : c.impact;
    text.appendChild(b); text.appendChild(small);
    const pts = document.createElement("span");
    pts.className = "pts";
    pts.textContent = (ok ? "+" : "−") + c.weight + " pts";
    label.appendChild(input); label.appendChild(text); label.appendChild(pts);
    box.appendChild(label);
  });

  const detail = document.getElementById("detail");
  detail.innerHTML = "";
  const h2 = document.createElement("h2"); h2.textContent = p.name;
  const sub = document.createElement("p"); sub.className = "sub";
  sub.textContent = p.type + " · " + p.url + " · score " + score + "/100 (" + aGrade(score) + ")";
  const bar = document.createElement("div"); bar.className = "bar";
  const fill = document.createElement("i"); fill.style.width = score + "%";
  bar.appendChild(fill);
  detail.appendChild(h2); detail.appendChild(sub); detail.appendChild(bar);

  const cats = [...new Set(AUDIT_DATA.checks.map(c => c.cat))];
  cats.forEach(cat => {
    const inCat = AUDIT_DATA.checks.filter(c => c.cat === cat);
    const got = inCat.reduce((s, c) => s + (A_STATE.passing.has(c.id) ? c.weight : 0), 0);
    const max = inCat.reduce((s, c) => s + c.weight, 0);
    const row = document.createElement("div"); row.className = "kv";
    const a = document.createElement("span"); a.textContent = cat;
    const b = document.createElement("b"); b.textContent = got + " / " + max;
    row.appendChild(a); row.appendChild(b);
    detail.appendChild(row);
  });

  const fh = document.createElement("h2");
  fh.textContent = findings.length ? "Fix these first" : "All checks pass";
  fh.style.marginTop = "18px";
  detail.appendChild(fh);
  if (!findings.length) {
    const note = document.createElement("p"); note.className = "note";
    note.textContent = "This site passes every check in the lite audit. Time to look at content depth and backlinks.";
    detail.appendChild(note);
  }
  findings.forEach(c => {
    const card = document.createElement("div"); card.className = "finding";
    const sev = document.createElement("span");
    sev.className = "sev" + (c.weight >= 10 ? "" : " med");
    sev.textContent = (c.weight >= 10 ? "High" : "Medium") + " · " + c.cat + " · +" + c.weight + " pts";
    const title = document.createElement("p");
    const tb = document.createElement("b"); tb.textContent = c.label;
    title.appendChild(tb);
    const fix = document.createElement("p"); fix.textContent = "Fix: " + c.fix;
    const why = document.createElement("p"); why.textContent = "Why: " + c.impact;
    const btn = document.createElement("button");
    btn.className = "primary fixbtn";
    btn.textContent = "Mark as fixed (+" + c.weight + ")";
    btn.onclick = () => { A_STATE.passing.add(c.id); aRender(); };
    card.appendChild(sev); card.appendChild(title); card.appendChild(fix); card.appendChild(why); card.appendChild(btn);
    detail.appendChild(card);
  });
}

if (typeof document !== "undefined") {
  aLoadPreset(0);
  document.getElementById("resetBtn").onclick = () => { aLoadPreset(0); aRender(); };
  document.getElementById("copyBtn").onclick = async (e) => {
    try { await navigator.clipboard.writeText(aReport()); } catch (err) { /* clipboard may be blocked */ }
    A_STATE.copied += 1;
    e.target.textContent = "Copied ✓ (" + A_STATE.copied + ")";
    setTimeout(() => { e.target.textContent = "Copy audit report"; }, 1600);
  };
  aRender();
}
if (typeof module !== "undefined") module.exports = { aScore, aGrade, aFindings, aLoadPreset, aReport, A_STATE };
