const $ = (selector) => document.querySelector(selector);

function link(label, url) {
  const item = document.createElement('li');
  const anchor = document.createElement('a');

  anchor.textContent = label;
  anchor.href = url;

  if (url.startsWith('http')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }

  item.append(anchor);

  return item;
}

function renderList(items) {
  const list = document.createElement('ul');
  list.className = 'tag-list';

  items.forEach((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    list.append(item);
  });

  return list;
}

function render(data) {
  $('#role').textContent = data.personalInfo.role;
  $('#hero-title').textContent = `Hello, I’m ${data.personalInfo.name}.`;
  $('#intro').textContent = data.personalInfo.intro;

  data.socialLinks.forEach(({ label: name, url }) =>
    $('#social-links').append(link(name, url)),
  );

  data.education.forEach((record) => {
    const article = document.createElement('article');
    article.className = 'education-item';

    const period = document.createElement('p');
    period.className = 'education-period';
    period.textContent = record.period;

    const details = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = `${record.title}: `;

    if (record.url) {
      const school = document.createElement('a');
      school.href = record.url;
      school.textContent = record.institution;
      title.append(school);
    } else title.append(record.institution);

    const description = document.createElement('p');
    description.textContent = record.description;

    details.append(title, description, renderList(record.topics));
    article.append(period, details);

    $('#education-list').append(article);
  });

  const categories = [
    'All',
    ...new Set(data.projects.map((project) => project.category)),
  ];

  categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = category;
    button.dataset.category = category;
    button.setAttribute('aria-pressed', String(index === 0));
    $('#project-filters').append(button);
  });

  data.projects.forEach((project) => {
    const article = document.createElement('article');
    article.className = 'project-card';
    article.dataset.category = project.category;

    const media = document.createElement(project.image ? 'img' : 'div');
    media.className = 'project-media';

    if (project.image) {
      media.src = project.image;
      media.alt = project.imageAlt;
      media.loading = 'lazy';
    } else media.textContent = 'Project image coming soon';

    const copy = document.createElement('div');
    copy.className = 'project-copy';

    const title = document.createElement('h3');
    title.textContent = project.title;

    const description = document.createElement('p');
    description.textContent = project.description;

    const anchor = document.createElement('a');
    anchor.className = 'project-link';
    anchor.href = project.link;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = 'View project on GitHub';

    copy.append(title, description, renderList(project.technologies), anchor);
    article.append(media, copy);

    $('#project-list').append(article);
  });

  data.skills.forEach((skill) => {
    const article = document.createElement('article');
    article.className = 'skill-card';

    const title = document.createElement('h3');
    title.textContent = skill.category;

    article.append(title, renderList(skill.items));

    $('#skill-list').append(article);
  });

  data.socialLinks.forEach(({ label: name, url }) =>
    $('#contact-links').append(link(name, url)),
  );

  $('#copyright').textContent = data.footer.copyright;
}

async function loadPortfolio() {
  try {
    const response = await fetch('data/portfolio.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    render(await response.json());

    $('#loading').hidden = true;
    $('#portfolio').hidden = false;

    setupInteractions();
  } catch (error) {
    console.error('Could not load portfolio data:', error);

    $('#loading').hidden = true;
    $('#error').hidden = false;
  }
}

function setupInteractions() {
  const toggle = $('.menu-toggle');
  const nav = $('#site-nav');

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  $('#project-filters').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    $('#project-filters')
      .querySelectorAll('button')
      .forEach((item) =>
        item.setAttribute('aria-pressed', String(item === button)),
      );

    document.querySelectorAll('.project-card').forEach((card) => {
      card.hidden =
        button.dataset.category !== 'All' &&
        card.dataset.category !== button.dataset.category;
    });
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          nav
            .querySelectorAll('[aria-current]')
            .forEach((item) => item.removeAttribute('aria-current'));
          nav
            .querySelector(`[href="#${entry.target.id}"]`)
            ?.setAttribute('aria-current', 'location');
        }
      }),
    { rootMargin: '-30% 0px -60%' },
  );
  sections.forEach((section) => observer.observe(section));

  const top = $('.back-top');

  window.addEventListener(
    'scroll',
    () => {
      top.hidden = window.scrollY < 500;
    },
    { passive: true },
  );

  top.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' }),
  );
}

loadPortfolio();
