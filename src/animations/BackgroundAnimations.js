export function day(skyId, cloudsId, sunId, step, maxStep) {
  const slideStep = step / maxStep;
  const sunPosition = -650 * slideStep;
  const cloudsPosition = -300 * slideStep;
  const red = 135 * slideStep;
  const green = 206 * slideStep;
  const blue = 238 * slideStep;
  // The sun rises
  document.querySelector(
    sunId
  ).style.transform = `translateY(${sunPosition}px)`;
  // clouds come up
  document.querySelector(
    cloudsId
  ).style.transform = `translateY(${cloudsPosition}px)`;
  // The sky color changes - desired blue: #87CEEE
  document.querySelector(skyId).style = `fill:rgb(${red}, ${green}, ${blue})`;
}
export function night(elements, step, maxStep) {
  // The darkness fades (webkit prefix for mobile Safari)
  const brightness = `brightness(${step / maxStep})`;
  elements.forEach((element) => {
    const el = document.querySelector(element);
    if (!el) return;
    el.style.filter = brightness;
    el.style.webkitFilter = brightness;
  });
}
export function sunset(skyId, cloudsId, sunId, step, maxStep) {
  // Reverse of day: sun lowers, sky returns to black
  day(skyId, cloudsId, sunId, maxStep - step, maxStep);
}
export function dusk(elements, step, maxStep) {
  // Reverse of night: scene darkens to blackness
  night(elements, maxStep - step, maxStep);
}
