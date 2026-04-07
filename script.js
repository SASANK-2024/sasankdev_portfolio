// ═══ SKILL FILTER — controls project visibility ═══
// Click a pill → filter projects by data-tags
// Click "All" → show all projects
// Active pill = blue style, others = grey

document.addEventListener("DOMContentLoaded", () => {
  const pills = document.querySelectorAll(".skill-pill");
  const projects = document.querySelectorAll(".project-row");

  const setActivePill = (clickedPill) => {
    pills.forEach((pill) => pill.classList.remove("active"));
    clickedPill.classList.add("active");
  };

  const filterProjects = (skill) => {
    projects.forEach((project) => {
      const tags = (project.dataset.tags || "")
        .toLowerCase()
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      const shouldShow = skill === "all" || tags.includes(skill);
      project.classList.toggle("hidden", !shouldShow);
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const selectedSkill = (pill.dataset.skill || "all").toLowerCase();
      setActivePill(pill);
      filterProjects(selectedSkill);
    });
  });

  const defaultPill = document.querySelector('.skill-pill[data-skill="all"]') || pills[0];
  if (defaultPill) {
    setActivePill(defaultPill);
    filterProjects((defaultPill.dataset.skill || "all").toLowerCase());
  }
});
