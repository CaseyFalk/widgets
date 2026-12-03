export function setValueForAttribute(node, name, value) {
  if (isAttributeNameSafe(name)) {
    if (value === null) {
      node.removeAttribute(name);
      return;
    }
    // ...
    node.setAttribute(name, value);
  }
}
