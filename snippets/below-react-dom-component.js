function setProp(domElement, tag, key, value, props, prevValue) {
  switch (key) {
    // ... style, className, onClick and many others ...
    default: {
      // ... event props like onClick return early ...
      const attributeName = getAttributeAlias(key);
      setValueForAttribute(domElement, attributeName, value);
    }
  }
}
