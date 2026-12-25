// Builds the project, experience and skill sections from content.js.
{
  const TYPES = {
    solo: ['Solo project', 'solo'],
    team: ['Team project', ''],
    contribution: ['Contribution', 'contrib'],
  };

  // el('p', { class: 'x' }, 'text', node) creates an element. Text is never treated as HTML.
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) if (value != null) node.setAttribute(key, value);
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  };
  const img = (file, alt, cls) => {
    const node = el('img', { src: `assets/img/${file}`, alt, class: cls, loading: 'lazy' });
    node.addEventListener('error', () => console.warn(`Picture not found: assets/img/${file}`));
    return node;
  };

  const tag = (p) => {
    const [text, cls] = TYPES[p.type] ?? [p.type ?? 'Project', ''];
    return el('span', { class: `tag ${cls}`.trim() }, p.label ?? text);
  };
  const text = (p) => [
    p.about && el('p', {}, p.about),
    p.myPart && el('p', { class: 'mine' }, el('strong', {}, 'My part:'), ` ${p.myPart}`),
    p.tech && el('p', { class: 'tech' }, p.tech),
  ];
  const actions = (p) => {
    const items = [
      p.demo && el('button', { class: 'btn', type: 'button', 'data-video': `assets/video/${p.demo}`, 'data-title': `${p.name} demo` }, `Watch ${p.name} demo`),
      p.live && el('a', { class: 'btn', href: p.live }, `Open ${p.name}`),
      ...(p.links ?? []).map(([label, url]) => el('a', { class: 'btn', href: url }, label)),
      p.github && el('a', { class: 'btn', href: p.github }, `${p.name} on GitHub`),
    ].filter(Boolean);
    return items.length > 0 && el('div', { class: 'actions' }, items);
  };

  const visual = (p) => {
    let box;
    if (p.phones?.length) {
      box = el('div', { class: 'visual phones' }, p.phones.slice(0, 3).map((f, i) => img(f, `${p.name} app screen ${i + 1}`, 'phone')));
    } else if (p.parts?.length && p.image) {
      box = el('div', { class: 'visual parts' }, img(p.image, p.imageText ?? p.name),
        el('ul', {}, p.parts.map(([title, note]) => el('li', {}, el('b', {}, title), note))));
    } else if (p.image) {
      box = el('div', { class: 'visual shot' }, img(p.image, p.imageText ?? `${p.name} screenshot`));
    }
    if (box && p.color) box.style.backgroundColor = p.color;
    return box;
  };

  const large = (p) => el('article', { class: 'project' }, visual(p), el('div', {}, tag(p), el('h3', {}, p.name), text(p), actions(p)));
  const small = (p) => el('article', {}, tag(p), el('h3', {}, p.name), text(p), actions(p));

  const testTable = (p) => p.table?.length > 0 && el('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': `${p.name} results` },
    el('table', {},
      el('caption', {}, p.tableTitle ?? 'Test results'),
      el('thead', {}, el('tr', {}, ['Test', 'Expected', 'Actual'].map((h) => el('th', { scope: 'col' }, h)))),
      el('tbody', {}, p.table.map((row) => el('tr', {}, row.map((cell, i) => el('td', { class: i === 2 ? 'fail' : null }, cell)))))));
  const score = (p) => p.passed != null && el('p', { class: 'result' },
    el('span', { class: 'pass' }, el('b', {}, String(p.passed)), 'passed'),
    el('span', { class: 'fail' }, el('b', {}, String(p.failed ?? 0)), 'failed'));
  const testing = (p) => el('article', {}, tag(p), el('h3', { class: 'mine' }, p.name), visual(p), text(p), score(p), testTable(p), actions(p));

  const job = (j) => el('div', { class: 'job' },
    el('strong', {}, [j.role, j.company].filter(Boolean).join(', ')),
    j.dates && el('p', {}, j.dates),
    j.tasks?.length > 0 && el('ul', {}, j.tasks.map((t) => el('li', {}, t))));

  const fill = (id, nodes) => document.getElementById(id).append(...nodes);

  try {
    const { projects, experience = [], skills = {} } = CONTENT;
    const inArea = (area) => projects.filter((p) => p.area === area);
    const dev = inArea('development');
    const isLarge = (p) => p.featured && visual(p);
    fill('dev-large', dev.filter(isLarge).map(large));
    fill('dev-small', dev.filter((p) => !isLarge(p)).map(small));
    fill('jobs', experience.filter((j) => j.area === 'qa').map(job));
    fill('other-jobs', experience.filter((j) => j.area !== 'qa').map(job));
    fill('qa-projects', inArea('qa').map(testing));
    fill('chain-large', inArea('blockchain').filter(isLarge).map(large));
    fill('chain-small', inArea('blockchain').filter((p) => !isLarge(p)).map(small));
    fill('skills', Object.entries(skills).map(([name, list]) => el('div', {}, el('h3', {}, name), el('ul', {}, list.map((s) => el('li', {}, s))))));
    for (const p of projects) {
      if (!['development', 'qa', 'blockchain'].includes(p.area)) console.warn(`"${p.name}" is hidden: area must be development, qa or blockchain.`);
    }
  } catch (error) {
    console.error('content.js could not be shown:', error);
    const editing = ['', 'localhost', '127.0.0.1'].includes(location.hostname);
    fill('dev-large', [el('p', { class: 'problem', role: 'alert' }, editing
      ? 'There is a typing mistake in content.js, so the projects cannot be shown. Check the last block you edited for a missing quote or comma. Do not publish yet.'
      : 'The projects could not be loaded. Please see my GitHub profile instead.')]);
  }
}
