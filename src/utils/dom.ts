export function getElement(selector: string | HTMLElement): HTMLElement {
  if (typeof selector !== "string") {
    return selector;
  }

  const element = document.querySelector(selector);
  if (!(element instanceof HTMLElement)) {
    throw new Error(`Element with selector "${selector}" not found.`);
  }
  return element;
}
