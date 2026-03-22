document.addEventListener('DOMContentLoaded', async () => {
  const toggle = document.getElementById('focus-toggle');
  const statusText = document.getElementById('status-text');

  // Load current state
  const isEnabled = await FocusStorage.get();
  toggle.checked = isEnabled;
  updateUI(isEnabled);

  // Listen for changes
  toggle.addEventListener('change', async (e) => {
    const newState = e.target.checked;
    await FocusStorage.set(newState);
    updateUI(newState);
  });

  function updateUI(active) {
    statusText.textContent = active ? 'Focus Mode ON' : 'Focus Mode OFF';
    statusText.style.color = active ? '#fff' : '#aaa';
  }
});
