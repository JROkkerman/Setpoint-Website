// Closing the previous step can move the selected one above the phone viewport.
const steps = document.querySelectorAll(".guide details");

for (const step of steps) {
  step.querySelector("summary").addEventListener("click", () => {
    requestAnimationFrame(() => {
      if (!step.open) return;

      // Support browsers that don't yet group disclosures by name.
      for (const other of steps) {
        if (other !== step) other.open = false;
      }
      if (step.getBoundingClientRect().top < 0) {
        step.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
  });
}
