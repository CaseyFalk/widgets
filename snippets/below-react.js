// Input renders an <input>, and completeWork runs for each element:
const instance = createInstance(
  type, newProps, rootContainerInstance, currentHostContext, workInProgress,
);
appendAllChildren(instance, workInProgress, false, false);
workInProgress.stateNode = instance;
finalizeInitialChildren(instance, type, newProps, currentHostContext);

// In finalizeInitialChildren:
setInitialProperties(domElement, type, props);
