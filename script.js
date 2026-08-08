(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    nav.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const title = document.querySelector('#stay-title');
  const kicker = document.querySelector('#stay-kicker');
  const body = document.querySelector('#stay-body');
  const panel = document.querySelector('#stay-copy');

  function chooseTab(tab) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    if (title) title.textContent = tab.dataset.title || '';
    if (kicker) kicker.textContent = tab.dataset.kicker || '';
    if (body) body.textContent = tab.dataset.body || '';
    if (panel) panel.setAttribute('aria-labelledby', tab.id);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else next = (index - 1 + tabs.length) % tabs.length;
      chooseTab(tabs[next]);
      tabs[next].focus();
    });
  });
})();
