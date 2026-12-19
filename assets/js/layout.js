const mainContent = document.querySelector("main");
const activeNavigationLink = document.querySelector(".site-header nav a.active");

if (mainContent) {
  const topbar = document.createElement("div");
  topbar.className = "content-topbar";
  topbar.textContent = activeNavigationLink?.textContent.trim() || document.title;
  topbar.setAttribute("aria-label", "Page navigation title");
  mainContent.before(topbar);
}

const iconPaths = {
  home: [
    "M3 10.5 12 3l9 7.5",
    "M5.5 9.5V21h13V9.5",
    "M9 21v-7h6v7",
  ],
  languages: [
    "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Z",
    "M3 12h18",
    "M12 3c2.5 2.5 2.5 15.5 0 18",
    "M12 3c-2.5 2.5-2.5 15.5 0 18",
  ],
};

const svgNamespace = "http://www.w3.org/2000/svg";
document.querySelectorAll(".site-header nav a").forEach((link) => {
  const iconType = link.href.endsWith("languages.html") ? "languages" : link.href.endsWith("index.html") ? "home" : null;
  if (!iconType) return;
  const icon = document.createElementNS(svgNamespace, "svg");
  icon.setAttribute("class", "nav-icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  iconPaths[iconType].forEach((data) => {
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute("d", data);
    icon.append(path);
  });
  link.prepend(icon);
});
