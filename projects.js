// ADD A NEW PROJECT: copy one block below, paste it at the TOP of the list, edit it, save.
// status can be: "Live", "In progress" or "Built". live and code are optional links.
const PROJECTS = [
  {
    title: "Atlas Learn",
    category: "Learning Plartform",
    description:
      "A learning platform where students practise with quiz questions and access study resources.",
    status: "Live",
    live: "https://atlas-learn.onrender.com",
    icon: "01"
  },

  {
    title: "Scientific calculator",
    category: "Scientific Tool",
    description: "A calculator that handles scientific operations through a clean, simple interface.",
    status: "Live",
    live: "https://scientific-calculator-rrsb.onrender.com/",
    icon: "02"
  },

  {
    title: "Business reply bot",
    category: "Telegram Automation",
    description:
      "A Telegram bot that answers customers' common questions for small businesses: prices, opening hours and location.",
    status: "In progress",
    icon: "03"

  },
];

const projectList = document.getElementById("projectList");

if (projectList) {
  projectList.innerHTML = PROJECTS.map((project) => `
    <article class="project-card">
      <div class="project-card-top">
        <span class="project-number">${project.icon}</span>
        <span class="project-status ${project.status === "Live" ? "live" : "progress"}">
          <span class="status-dot"></span>
          ${project.status}
        </span>
      </div>

      <div class="project-card-content">
        <p class="project-category">${project.category}</p>
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>
      </div>

      <div class="project-card-bottom">
        ${project.live
      ? `<a href="${project.live}" class="project-button"
                 target="_blank" rel="noopener noreferrer">
                 View Project <span aria-hidden="true">↗</span>
               </a>`
      : `<span class="project-coming">Project in development</span>`
    }
      </div>
    </article>
  `).join("");
}