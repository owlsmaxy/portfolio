// =====================================================================
// EDIT YOUR PROJECTS HERE (this is the only file you need for cards)
//
// ADD A PROJECT: copy one { ... } block, paste it at the TOP of the list, edit it.
//
// Fields:
//   title, category, description   -> the text on the card
//   status      -> "Live", "In progress" or "Built"
//   live        -> link to the project (optional)
//   icon        -> the number shown top-left, e.g. "01"
//   buttonText  -> text on the button under the card   (optional, default "View Project")
//   comingText  -> text shown when there is no link     (optional, default "Project in development")
// =====================================================================
const PROJECTS = [
  {
    title: "Atlas Learn",
    category: "Learning Platform",
    description:
      "A learning platform where students practise with quiz questions and access study resources.",
    status: "Live",
    live: "https://atlas-learn.onrender.com",
    icon: "01",
    buttonText: "View Project"
  },
  {
    title: "Scientific calculator",
    category: "Scientific Tool",
    description:
      "A calculator that handles scientific operations through a clean, simple interface.",
    status: "Live",
    live: "https://scientific-calculator-rrsb.onrender.com/",
    icon: "02",
    buttonText: "View Project"
  },
  {
    title: "Business reply bot",
    category: "Telegram Automation",
    description:
      "A Telegram bot that answers customers' common questions for small businesses: prices, opening hours and location.",
    status: "In progress",
    icon: "03",
    comingText: "Project in development"
  }
];

// The text shown under the whole group of cards. Edit it, or set it to "" to hide it.
const PROJECTS_NOTE = "More projects are on the way. Check back soon.";

// ---------------------------------------------------------------------
// Rendering code (you don't need to touch anything below this line)
// ---------------------------------------------------------------------
function esc(value) {
  const d = document.createElement("div");
  d.textContent = value == null ? "" : String(value);
  return d.innerHTML;
}

const projectList = document.getElementById("projectList");
const projectsNote = document.getElementById("projectsNote");

if (projectList) {
  if (!PROJECTS.length) {
    projectList.innerHTML = '<p class="lead">New projects are on the way.</p>';
  } else {
    projectList.innerHTML = PROJECTS.map((p) => {
      const isLive = p.status === "Live";
      const button = p.live
        ? `<a href="${esc(p.live)}" class="project-button" target="_blank" rel="noopener noreferrer">
             ${esc(p.buttonText || "View Project")} <span aria-hidden="true">&#8599;</span>
           </a>`
        : `<span class="project-coming">${esc(p.comingText || "Project in development")}</span>`;
      return `
      <article class="project-card">
        <div class="project-card-top">
          <span class="project-number">${esc(p.icon)}</span>
          <span class="project-status ${isLive ? "live" : "progress"}">
            <span class="status-dot"></span>${esc(p.status)}
          </span>
        </div>
        <div class="project-card-content">
          <p class="project-category">${esc(p.category)}</p>
          <h3>${esc(p.title)}</h3>
          <p class="project-description">${esc(p.description)}</p>
        </div>
        <div class="project-card-bottom">${button}</div>
      </article>`;
    }).join("");
  }
}

if (projectsNote) {
  projectsNote.textContent = PROJECTS_NOTE;
  projectsNote.hidden = !PROJECTS_NOTE;
}
