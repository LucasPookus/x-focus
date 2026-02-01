/**
 * X-Focus Popup Script
 * Manages the toggle switch and syncs with storage
 */

const STORAGE_KEY = 'xFocusEnabled';
const toggle = document.getElementById('focusToggle');

/**
 * Load current state and update toggle
 */
async function loadState() {
  try {
    const result = await chrome.storage.sync.get(STORAGE_KEY);
    toggle.checked = result[STORAGE_KEY] ?? false;
  } catch (error) {
    console.error('X-Focus: Failed to load state', error);
  }
}

/**
 * Save state when toggle changes
 */
toggle.addEventListener('change', async () => {
  try {
    await chrome.storage.sync.set({ [STORAGE_KEY]: toggle.checked });
  } catch (error) {
    console.error('X-Focus: Failed to save state', error);
  }
});

// Initialize on popup open
loadState();
