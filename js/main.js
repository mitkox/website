(() => {
  'use strict';
  const year = document.getElementById('currentYear');
  if (year) year.textContent = String(new Date().getFullYear());

  // Disclosures become a keyboard-operable tab set only after enhancement.
  const tabs = [...document.querySelectorAll('[data-domain]')];
  if (tabs.length) {
    const tablist = document.querySelector('.domain-tabs');
    const panels = document.querySelector('.domain-panels');
    let activeTab;

    const activate = (tab, moveFocus = false) => {
      if (tab !== activeTab) {
        activeTab = tab;
        tablist.style.setProperty('--active-tab', tabs.indexOf(tab));
        tabs.forEach(item => {
          const selected = item === tab;
          item.setAttribute('aria-selected', String(selected));
          item.tabIndex = selected ? 0 : -1;
          const panel = document.getElementById(item.getAttribute('aria-controls'));
          panel.hidden = !selected;
          panel.setAttribute('role', 'tabpanel');
          panel.setAttribute('aria-labelledby', item.id);
          panel.tabIndex = 0;
          panel.classList.toggle('is-entering', selected);
        });
      }
      if (moveFocus) tab.focus();
    };
    tablist.hidden = false;
    panels.classList.add('enhanced');
    activate(tabs[0]);
    tabs.forEach((tab, index) => {
      tab.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse') return;
        const focused = document.activeElement;
        if (focused?.matches(':focus-visible') && (tablist.contains(focused) || panels.contains(focused))) return;
        activate(tab);
      });
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        activate(tabs[next], true);
      });
    });
  }

  // Keep an encoded mailto fallback and use the decoded address for native activation.
  const contactAddress = () => atob('Y29udGFjdEBtaXRrb3guY29t');
  document.querySelectorAll('[data-email-compose]').forEach(link => {
    const encodedHref = link.getAttribute('href');
    const { search } = new URL(link.href);
    link.addEventListener('click', event => {
      if (!event.isTrusted) {
        event.preventDefault();
        return;
      }
      link.href = `mailto:${contactAddress()}${search}`;
      setTimeout(() => link.setAttribute('href', encodedHref), 0);
    });
  });

  const copy = document.getElementById('copyEmail');
  const status = document.getElementById('contactStatus');
  if (copy && status && navigator.clipboard && isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async event => {
      if (!event.isTrusted) return;
      const address = contactAddress();
      try {
        await navigator.clipboard.writeText(address);
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = `Clipboard access was blocked. You can copy ${address} manually.`;
      }
    });
  }

  // Remove the previous offline worker; Git-deployed updates should stay current.
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(registrations => {
      registrations.forEach(registration => registration.unregister().catch(() => {}));
    }).catch(() => {});
  }
})();
