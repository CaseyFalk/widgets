// Before setting an attribute, check whether the element already has it:
for (unsigned index = 0; index < size(); ++index) {
  auto& item = at(index);
  if (!item.GetName().HasPrefix()) {
    if (hint == item.LocalName()) {
      return &item;
    }
  }
  // ... attributes with prefixes get a slower check afterward ...
}
