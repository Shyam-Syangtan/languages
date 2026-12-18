const romanToggle = document.querySelector("#roman-toggle");
const scriptCharts = document.querySelector("#script-charts");

romanToggle.addEventListener("click", () => {
  const romanVisible = romanToggle.getAttribute("aria-pressed") === "true";
  romanToggle.setAttribute("aria-pressed", String(!romanVisible));
  romanToggle.textContent = romanVisible ? "Show Roman" : "Hide Roman";
  scriptCharts.classList.toggle("hide-roman", romanVisible);
});
