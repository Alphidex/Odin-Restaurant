function createElement(type, options={}) {
  const element = document.createElement(type);
  if (options.text) {element.textContent = options.text;}
  if (options.id) {element.id = options.id;}
  if (options.class) {element.className = options.class;}
  if (options.src) {element.src = options.src;}
  return element;
}

export { createElement };