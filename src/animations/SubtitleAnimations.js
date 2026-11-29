export default function write(wrapper, text) {
  const el = document.querySelector(wrapper);
  if (!el) return;
  const content = text ?? "";
  el.innerHTML = content;
  el.style.display = content.trim() ? "" : "none";
}
