function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    el.setAttribute(k, v);
  }
  kids.flat().forEach(k => el.append(k));
  return el;
}
const ext = { target: "_blank", rel: "noopener noreferrer" };

function ProjectCard(p) {
  return h("article", { class: "card" },
    h("div", { class: "card-top" }, h("h3", {}, p.name), h("span", { class: "tag" }, p.status)),
    h("p", {}, p.desc),
    h("ul", { class: "chips", "aria-label": "Tech stack" }, p.stack.map(s => h("li", {}, s))),
    h("div", { class: "links" },
      h("a", { href: p.repo, ...ext }, "Repository"),
      p.demo ? h("a", { href: p.demo, ...ext }, "Live demo") : h("span", { class: "muted" }, "No live demo yet")));
}

function TimelineItem(t, i) {
  const id = "tl-" + i;
  const btn = h("button", { class: "tl-btn", "aria-expanded": "false", "aria-controls": id },
    h("span", { class: "tl-when" }, t.when), h("span", { class: "tl-title" }, t.title));
  const body = h("p", { id, class: "tl-body", hidden: "" }, t.body);
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    body.hidden = open;
  });
  return h("li", {}, btn, body);
}

function renderAll(site) {
  document.getElementById("project-list").append(...site.projects.map(ProjectCard));
  document.getElementById("skill-list").append(...site.skills.map(s =>
    h("li", {}, h("span", {}, s.name), h("span", { class: "muted" }, s.label))));
  document.getElementById("timeline").append(...site.journey.map(TimelineItem));
  document.getElementById("contact-list").append(...site.contact.map(c =>
    h("li", {}, h("span", { class: "muted" }, c.label + ": "),
      c.href ? h("a", { href: c.href, ...ext }, c.text) : h("span", {}, c.text))));
  const g = document.getElementById("petals");
  for (let i = 0; i < 6; i++) g.append(h("ellipse", { cx: 0, cy: -34, rx: 12, ry: 30, transform: `rotate(${i * 60})` }));
}