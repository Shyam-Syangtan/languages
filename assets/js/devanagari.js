// Toggles the Roman labels shown beneath characters in the script charts.
const romanToggle = document.querySelector("#roman-toggle");
const scriptCharts = document.querySelector("#script-charts");

// Update the button label, accessible state, and chart visibility together.
romanToggle.addEventListener("click", () => {
  const romanVisible = romanToggle.getAttribute("aria-pressed") === "true";
  romanToggle.setAttribute("aria-pressed", String(!romanVisible));
  romanToggle.textContent = romanVisible ? "Show Roman" : "Hide Roman";
  scriptCharts.classList.toggle("hide-roman", romanVisible);
});
