const motionButton = document.querySelector(".garden__motion");
const scene = document.querySelector(".garden__scene");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateControl() {
  motionButton.hidden = reducedMotion.matches;
}

motionButton.addEventListener("click", () => {
  const paused = motionButton.getAttribute("aria-pressed") === "true";
  scene.classList.toggle("garden__scene--paused", !paused);
  motionButton.setAttribute("aria-pressed", String(!paused));
});

reducedMotion.addEventListener("change", updateControl);
updateControl();
