/* Emergence site script
   1. Mobile menu
   2. Builds the program from PROGRAM (program.html)
   3. Builds the committees from ORGANIZERS (organizers.html)
   You shouldn't need to edit this file to update content. */

(function () {
  "use strict";

  /* ---------- 1. Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  var DOTS = { art: "dot-art", banquet: "dot-banquet", keynote: "dot-keynote" };

  /* ---------- 2. Program ---------- */
  var programRoot = document.getElementById("program");
  if (programRoot && window.PROGRAM) {
    window.PROGRAM.forEach(function (day) {
      var section = el("section", "split strong day");
      section.id = day.id;
      section.setAttribute("aria-labelledby", day.id + "-title");

      var head = el("div", "split-head day-head");
      var titleBlock = el("div", "day-title");
      titleBlock.appendChild(el("p", "label", day.label));
      var h2 = el("h2", "section-title", day.date);
      h2.id = day.id + "-title";
      titleBlock.appendChild(h2);
      head.appendChild(titleBlock);

      (day.venues || []).forEach(function (v) {
        var venue = el("div", "venue");
        venue.appendChild(el("p", "label", v.label));
        venue.appendChild(el("p", null, v.text));
        head.appendChild(venue);
      });

      var list = el("ol", "split-body sessions");
      day.sessions.forEach(function (s) {
        var li = el("li", "session" + (s.type === "break" ? " is-break" : ""));
        li.appendChild(el("span", "session-time", s.time));
        var body = el("div", "session-body");
        var title = el("p", "session-title");
        if (s.dot && DOTS[s.dot]) {
          var dot = el("span", "dot " + DOTS[s.dot]);
          dot.setAttribute("aria-hidden", "true");
          title.appendChild(dot);
        }
        title.appendChild(el("span", null, s.title));
        body.appendChild(title);
        if (s.note) body.appendChild(el("p", "session-note", s.note));
        if (s.talks && s.talks.length) {
          var talks = el("ul", "talks");
          s.talks.forEach(function (t) {
            var item = el("li");
            item.appendChild(el("strong", null, t.speaker));
            if (t.title) item.appendChild(document.createTextNode(", " + t.title));
            talks.appendChild(item);
          });
          body.appendChild(talks);
        }
        li.appendChild(body);
        list.appendChild(li);
      });

      section.appendChild(head);
      section.appendChild(list);
      programRoot.appendChild(section);
    });
  }

  /* ---------- 3. Organizers ---------- */
  var orgRoot = document.getElementById("organizers");
  if (orgRoot && window.ORGANIZERS) {
    window.ORGANIZERS.forEach(function (group, i) {
      var section = el("section", "split strong");
      var id = "group-" + i;
      section.setAttribute("aria-labelledby", id);
      var h2 = el("h2", "section-title split-head", group.title);
      h2.id = id;
      section.appendChild(h2);
      var ul = el("ul", "people split-body");
      group.people.forEach(function (p) {
        var li = el("li");
        li.appendChild(el("span", "person-name", p.name));
        li.appendChild(el("span", "person-org", p.affiliation));
        ul.appendChild(li);
      });
      section.appendChild(ul);
      orgRoot.appendChild(section);
    });
  }
})();
