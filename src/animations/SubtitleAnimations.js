export default function write(wrapper, text, { centered = false } = {}) {
  const el = document.querySelector(wrapper);
  if (!el) return;
  const content = text ?? "";
  el.innerHTML = content;
  const hasText = Boolean(content.trim());
  el.style.display = hasText ? "" : "none";
  el.classList.toggle("subtitle--centered", centered && hasText);
}
