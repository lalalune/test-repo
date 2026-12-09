export function titleCase(text) {
  return text.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
}
