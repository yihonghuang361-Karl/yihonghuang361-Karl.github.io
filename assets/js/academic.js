(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  const theme = document.querySelector('.theme');
  const language = document.querySelector('.language');
  const expand = document.querySelector('.expand');
  const papers = [...document.querySelectorAll('.paper')];
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.firstElementChild.className = open ? 'fas fa-times' : 'fas fa-bars';
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.masthead')) setMenu(false);
  });

  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', dark);
    theme.firstElementChild.className = dark ? 'far fa-sun' : 'far fa-moon';
  }
  setTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  const allOpen = () => papers.every(paper => paper.open);
  expand.addEventListener('click', () => {
    const open = !allOpen();
    papers.forEach(paper => { paper.open = open; });
  });
  papers.forEach(paper => paper.addEventListener('toggle', () => {
    expand.textContent = allOpen() ? expand.dataset.close : expand.dataset.open;
  }));

  let current;
  function syncSection() {
    const threshold = document.querySelector('.masthead').offsetHeight + 65;
    let index = 0;
    sections.forEach((section, n) => {
      if (section.getBoundingClientRect().top <= threshold) index = n;
    });
    if (innerHeight + scrollY >= root.scrollHeight - 2) index = links.length - 1;
    const hash = scrollY < 40 ? '' : links[index].hash;
    if (hash === current) return;
    current = hash;
    links.forEach(link => link.removeAttribute('aria-current'));
    links[index].setAttribute('aria-current', 'location');
    language.hash = hash;
  }
  root.classList.add('ready');
  [theme, menu, expand].forEach(button => { button.hidden = false; });
  addEventListener('scroll', syncSection, { passive: true });
  addEventListener('resize', syncSection);
  syncSection();
})();
