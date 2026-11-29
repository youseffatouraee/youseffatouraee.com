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

function setSceneBrightness(amount) {
  // SVG feComponentTransfer — works on Chrome iOS / WebKit where CSS filter on <g> fails
  const slope = Math.max(0, Math.min(1, amount));
  ["brightness-r", "brightness-g", "brightness-b"].forEach((id) => {
    const channel = document.getElementById(id);
    if (channel) channel.setAttribute("slope", String(slope));
  });
}

export function night(_elements, step, maxStep) {
  // Darkness fades as day begins (0 = black, 1 = full light)
  setSceneBrightness(step / maxStep);
}

export function sunset(skyId, cloudsId, sunId, step, maxStep) {
  // Reverse of day: sun lowers, sky returns to black
  day(skyId, cloudsId, sunId, maxStep - step, maxStep);
}

export function dusk(elements, step, maxStep) {
  // Reverse of night: scene darkens to blackness
  night(elements, maxStep - step, maxStep);
}
