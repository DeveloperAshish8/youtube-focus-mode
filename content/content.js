let isFocusActive = false;

async function init() {
  // Read initial state
  isFocusActive = await FocusStorage.get();
  
  if (isFocusActive) {
    FocusLogic.enable();
  }

  // Listen for toggles from the popup
  FocusStorage.onChange((newValue) => {
    isFocusActive = newValue;
    if (isFocusActive) {
      FocusLogic.enable();
    } else {
      FocusLogic.disable();
    }
  });

  // Watch for dynamic URL changes (YouTube SPA routing)
  document.addEventListener('yt-navigate-finish', () => {
    if (isFocusActive) {
      FocusLogic.checkPage();
    }
  });
  
  // Fallback for SPA navigation: observe body for structural changes/title changes
  let lastUrl = location.href; 
  const observer = new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      if (isFocusActive) {
        FocusLogic.checkPage();
      }
    }
  });
  
  observer.observe(document.querySelector('body') || document.documentElement, {
    childList: true,
    subtree: true
  });
}

// Ensure execution
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
