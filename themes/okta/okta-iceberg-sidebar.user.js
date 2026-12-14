// ==UserScript==
// @name         Okta Iceberg — sidebar support
// @namespace    local.okta.iceberg
// @version      2.0.5
// @description  Applies the companion Stylus theme inside Okta's open shadow roots.
// @match        https://*.okta.com/app/UserHome*
// @match        https://*.okta.com/enduser/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Install alongside themes/okta/theme.css using Tampermonkey or Violentmonkey.
(() => {
  const css = `
    :host {
      color-scheme: dark;
      color: var(--ib-fg, #c6c8d1);
      background-color: var(--ib-bg, #161821) !important;
    }
    *, *::before, *::after {
      border-color: var(--ib-border, #3e445e) !important;
      scrollbar-color: var(--ib-border, #3e445e) var(--ib-bg, #161821);
    }
    div, header, main, nav, aside, section, footer, slot {
      background-color: transparent !important;
      color: var(--ib-fg, #c6c8d1) !important;
    }
    :host > div, main {
      background-color: var(--ib-bg, #161821) !important;
    }
    nav, aside, [role="navigation"], .MuiPaper-root,
    [data-se="sidenav-header-logo-container"],
    [data-se="sidenav-toggle-button"] {
      background-color: var(--ib-panel, #0f1117) !important;
    }
    header, [role="banner"], .MuiAppBar-root,
    div:has(> slot[name="top-nav-left-side"]),
    div:has(> slot[name="top-nav-right-side"]) {
      background-color: var(--ib-bg, #161821) !important;
      border-bottom: 0 !important;
      box-shadow: none !important;
    }
    :host(.app-settings--drawer),
    :host(.app-settings--drawer) > div,
    :host(.app-settings--drawer) :is(main, header, dialog, [role="dialog"]),
    :host(.app-settings--drawer) :has(> slot[name="header"], > slot[name="content"]) {
      background-color: var(--ib-panel, #0f1117) !important;
    }
    /* Okta's close icon is a background image with a hard-coded dark fill. */
    :host(.app-settings--drawer) [data-se="drawer--close-button"] {
      position: relative;
      background-image: none !important;
    }
    :host(.app-settings--drawer) [data-se="drawer--close-button"]::before,
    :host(.app-settings--drawer) [data-se="drawer--close-button"]::after {
      content: "";
      position: absolute;
      inset: 50% auto auto 50%;
      width: 14px;
      height: 2px;
      border-radius: 1px;
      background-color: currentColor;
      translate: -50% -50%;
      pointer-events: none;
    }
    :host(.app-settings--drawer) [data-se="drawer--close-button"]::before {
      rotate: 45deg;
    }
    :host(.app-settings--drawer) [data-se="drawer--close-button"]::after {
      rotate: -45deg;
    }
    h1, h2, h3, p, span, a, button, .MuiTypography-root,
    .MuiSvgIcon-root, .MuiListItemIcon-root {
      color: var(--ib-fg, #c6c8d1) !important;
    }
    svg {
      color: var(--ib-fg, #c6c8d1) !important;
      fill: currentColor !important;
    }
    svg path:not([fill="none"]) {
      fill: currentColor !important;
    }
    svg [stroke]:not([stroke="none"]) {
      stroke: currentColor !important;
    }
    [data-se="sidenav-toggle-button"]::before {
      background-color: var(--ib-card, #1e2132) !important;
      box-shadow: 0 0 0 1px var(--ib-border, #3e445e) !important;
    }
    [data-se="sidenav-toggle-button"]:hover::before {
      background-color: var(--ib-selected, #2a3158) !important;
    }
    button, a { background-color: transparent !important; }
    button:hover, a:hover, .MuiListItemButton-root:hover {
      background-color: var(--ib-hover, #272c42) !important;
      color: var(--ib-orange, #e2a478) !important;
    }
    [aria-current="page"], [aria-selected="true"], .Mui-selected {
      background-color: var(--ib-selected, #2a3158) !important;
      color: var(--ib-blue, #84a0c6) !important;
    }
    [aria-current="page"] *, [aria-selected="true"] *, .Mui-selected * {
      color: var(--ib-blue, #84a0c6) !important;
    }
    [data-se="sidenav-header-logo"] svg {
      filter: brightness(0) saturate(100%) invert(82%) sepia(12%) hue-rotate(180deg) !important;
    }
    [data-se="sidenav-header-logo"] img {
      background-color: #d2d4de !important;
      padding: 6px !important;
      border-radius: 4px !important;
      box-sizing: border-box !important;
    }
    :focus-visible {
      outline: 2px solid var(--ib-orange, #e2a478) !important;
      outline-offset: 2px !important;
    }
  `;
  const watched = new WeakSet();
  const pendingDrawers = new WeakSet();
  const drawer = 'o-drawer.app-settings--drawer';

  function scanHost(host) {
    if (host.shadowRoot) {
      watch(host.shadowRoot);
    } else if (host.matches(drawer) && !host.classList.contains('hydrated') && !pendingDrawers.has(host)) {
      pendingDrawers.add(host);
      // A lazy Stencil component can attach its shadow root after it is added to the DOM.
      const hydration = new MutationObserver(() => {
        if (host.shadowRoot) watch(host.shadowRoot);
        if (host.shadowRoot || host.classList.contains('hydrated')) hydration.disconnect();
      });
      hydration.observe(host, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function scan(node) {
    if (node.nodeType === Node.ELEMENT_NODE) scanHost(node);
    node.querySelectorAll?.(`[data-odyssey-react-web-component], ${drawer}`).forEach(scanHost);
  }

  function watch(root) {
    if (watched.has(root)) return;
    watched.add(root);
    if (root instanceof ShadowRoot) {
      const style = document.createElement('style');
      style.textContent = css;
      // Reuse Okta's style nonce when the page has a nonce-based CSP.
      const nonce = root.querySelector('style[nonce]')?.nonce
        || document.querySelector('script[nonce], style[nonce]')?.nonce;
      if (nonce) style.nonce = nonce;
      root.append(style);
    }
    new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) scan(node);
      }
    }).observe(root, { childList: true, subtree: true });
    scan(root);
  }

  watch(document);
})();
