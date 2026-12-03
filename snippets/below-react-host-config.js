// For an <input>:
for (const propKey in props) {
  const propValue = props[propKey];
  switch (propKey) {
    // ... name, type, value and a few others are handled separately ...
    default: {
      setProp(domElement, tag, propKey, propValue, props, null);
    }
  }
}
