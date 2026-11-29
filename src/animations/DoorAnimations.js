function DoorAnimations(doorId, step, maxStep) {
  const distance = 140;
  let slideStep = distance - (step / maxStep) * distance;
  if (step < 1) slideStep = distance;
  const el = document.querySelector(doorId);
  if (!el) return;
  // SVG attribute transform — reliable inside filtered <g> (CSS transform can no-op there)
  el.setAttribute("transform", `translate(0 ${slideStep})`);
  el.style.transform = "";
}
export default DoorAnimations;
