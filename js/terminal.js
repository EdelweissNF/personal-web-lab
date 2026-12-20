function initTerminal(site) {
  const out = document.getElementById("term-out");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-in");
  const history = []; let hi = 0;
  const cmds = {
    help: () => ["Commands: help, about, projects, skills, contact, clear"],
    about: () => ["Edelweiss (EdelweissNF). Self-directed learner: programming, AI, web, math, economics.", "Building quietly. Learning continuously."],
    projects: () => site.projects.map(p => `${p.name} [${p.status}] - ${p.stack.join(", ")}`),
    skills: () => site.skills.map(s => `${s.name}: ${s.label}`),
    contact: () => site.contact.map(c => `${c.label}: ${c.href || c.text}`),
    clear: () => { out.textContent = ""; return []; }
  };
  const print = (t, cls) => { const d = document.createElement("div"); d.textContent = t; if (cls) d.className = cls; out.append(d); };
  print("Type 'help' to get started.", "muted");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = "";
    if (!raw) return;
    history.push(raw); hi = history.length;
    print("$ " + raw, "cmd");
    const fn = cmds[raw.toLowerCase()];
    (fn ? fn() : [`Command not found: ${raw}. Try 'help'.`]).forEach(l => print(l));
    out.scrollTop = out.scrollHeight;
  });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = history[hi]; }
    if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(history.length, hi + 1); input.value = history[hi] || ""; }
  });
  document.getElementById("term").addEventListener("click", () => { if (!getSelection().toString()) input.focus(); });
}