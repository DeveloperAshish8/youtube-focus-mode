// Styles to hide elements continuously
const HIDE_STYLE_ID = 'yt-focus-mode-style';
const OVERLAY_ID = 'yt-focus-mode-overlay';

function addHidingRules() {
  if (document.getElementById(HIDE_STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = HIDE_STYLE_ID;
  style.textContent = `
    /* Home page feed */
    ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
      display: none !important;
    }

    /* Watch page right sidebar */
    #related,
    ytd-watch-next-secondary-results-renderer {
      display: none !important;
    }
    
    /* End screen suggestions */
    .ytp-endscreen-content {
      display: none !important;
    }
    .ytp-ce-video, .ytp-ce-channel {
      display: none !important;
    }
    
    /* Ensure search results remain visible. ytd-search does not need hiding */
    
    /* Overlay for Home page */
    #${OVERLAY_ID} {
      position: fixed;
      top: 56px; /* Below the navbar */
      left: 0;
      right: 0;
      bottom: 0;
      background-color: var(--yt-spec-base-background, #0f0f0f);
      color: var(--yt-spec-text-primary, #fff);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      font-family: 'Roboto', 'Inter', Arial, sans-serif;
      text-align: center;
    }
    #${OVERLAY_ID} h1 {
      font-size: 32px;
      margin-bottom: 16px;
      font-weight: 500;
    }
    #${OVERLAY_ID} p {
      font-size: 18px;
      color: var(--yt-spec-text-secondary, #aaa);
    }
  `;
  (document.head || document.documentElement).appendChild(style);
}

function removeHidingRules() {
  const style = document.getElementById(HIDE_STYLE_ID);
  if (style) style.remove();
  
  removeOverlay();
}

function createOverlay() {
  if (document.getElementById(OVERLAY_ID)) return;

  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;
  overlay.innerHTML = `
    <h1>Focus Mode is ON</h1>
    <p>Search for something intentional.</p>
  `;
  document.body.appendChild(overlay);
}

function removeOverlay() {
  const overlay = document.getElementById(OVERLAY_ID);
  if (overlay) overlay.remove();
}

// Determines which page we are on and applies specific logic
function applyPageSpecificLogic() {
  const url = window.location.href;
  
  if (url === 'https://www.youtube.com/' || url.startsWith('https://www.youtube.com/?')) {
    // Home page
    createOverlay();
  } else {
    // Watch, Search, or other pages
    removeOverlay();
  }
}

const FocusLogic = {
  enable: () => {
    addHidingRules();
    applyPageSpecificLogic();
  },
  disable: () => {
    removeHidingRules();
  },
  checkPage: () => {
    applyPageSpecificLogic();
  }
};
