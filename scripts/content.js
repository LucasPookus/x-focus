/**
 * X-Focus Content Script
 * Manages the .x-focus-enabled body class based on stored state
 * Handles SPA navigation and auto-clicks Following tab
 */

const STORAGE_KEY = 'xFocusEnabled';
const BODY_CLASS = 'x-focus-enabled';

let isEnabled = false;

/**
 * Apply or remove the focus mode class based on state
 */
function applyFocusMode(enabled) {
  isEnabled = enabled;
  if (enabled) {
    document.body.classList.add(BODY_CLASS);
    clickFollowingTab();
  } else {
    document.body.classList.remove(BODY_CLASS);
  }
}

/**
 * Click the "Following" tab if we're on a page that has it
 */
function clickFollowingTab() {
  if (!isEnabled) return;

  const tablist = document.querySelector('[role="tablist"]');
  if (!tablist) return;

  const tabs = tablist.querySelectorAll('[role="tab"]');
  if (tabs.length >= 2) {
    const followingTab = tabs[1]; // Second tab is "Following"
    const isSelected = followingTab.getAttribute('aria-selected') === 'true';

    if (!isSelected) {
      followingTab.click();
    }
  }
}

/**
 * Wait for an element to appear in the DOM
 */
function waitForElement(selector, callback, timeout = 5000) {
  const existing = document.querySelector(selector);
  if (existing) {
    callback(existing);
    return;
  }

  const observer = new MutationObserver(() => {
    const element = document.querySelector(selector);
    if (element) {
      clearTimeout(timeoutId);
      observer.disconnect();
      callback(element);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  const timeoutId = setTimeout(() => observer.disconnect(), timeout);
}

/**
 * Handle navigation events (SPA route changes)
 */
function handleNavigation() {
  if (!isEnabled) return;

  // Wait for tablist to appear, then click Following
  waitForElement('[role="tablist"]', () => {
    // Small delay to ensure tabs are fully rendered
    setTimeout(clickFollowingTab, 100);
  });
}

/**
 * Set up SPA navigation detection
 */
function setupNavigationDetection() {
  // Intercept History API
  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function(...args) {
    const result = originalPushState.apply(history, args);
    handleNavigation();
    return result;
  };

  history.replaceState = function(...args) {
    const result = originalReplaceState.apply(history, args);
    handleNavigation();
    return result;
  };

  // Handle back/forward navigation
  window.addEventListener('popstate', handleNavigation);
}

/**
 * Initialize: read stored state and apply
 */
async function initialize() {
  try {
    const result = await chrome.storage.sync.get(STORAGE_KEY);
    const enabled = result[STORAGE_KEY] ?? false;

    // Wait for body to exist if we're at document_start
    if (document.body) {
      applyFocusMode(enabled);
      setupNavigationDetection();
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        applyFocusMode(enabled);
        setupNavigationDetection();
      });
    }
  } catch (error) {
    console.error('X-Focus: Failed to initialize', error);
  }
}

/**
 * Listen for storage changes (when user toggles in popup)
 */
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes[STORAGE_KEY]) {
    applyFocusMode(changes[STORAGE_KEY].newValue);
  }
});

// Initialize on load
initialize();
