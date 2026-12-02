export function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function setText(element, text) {
  if (element) element.textContent = text;
}

export function clearElement(element) {
  if (element) element.replaceChildren();
}
