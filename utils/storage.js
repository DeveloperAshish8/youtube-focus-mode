const FocusStorage = {
  get: async () => {
    return new Promise((resolve) => {
      browser.storage.local.get(["focusModeEnabled"], (result) => {
        // Default to true if not set
        resolve(
          result.focusModeEnabled !== undefined
            ? result.focusModeEnabled
            : true,
        );
      });
    });
  },
  set: async (isEnabled) => {
    return new Promise((resolve) => {
      browser.storage.local.set({ focusModeEnabled: isEnabled }, () => {
        resolve();
      });
    });
  },
  onChange: (callback) => {
    browser.storage.onChanged.addListener((changes, namespace) => {
      if (namespace === "local" && changes.focusModeEnabled) {
        callback(changes.focusModeEnabled.newValue);
      }
    });
  },
};
