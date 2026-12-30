// Builds each page from content.js. You normally don't need to edit this file.
{
const page = document.body.dataset.page;
const pages = {index:'Home',research:'Research',team:'Team',publications:'Publications',news:'News','lab-fun':'Lab Fun',contact:'Contact'};
const paras = a => a.map(t => `<p>${t}</p>`).join('');
const pic = (src, alt, cls='') => src ? `<img class="photo ${cls}" src="${src}" alt="${alt}">` : `<div class="ph ${cls}">Photo: ${alt}</div>`;
const mail = `<a href="mailto:${LAB.email}">${LAB.email}</a>`;

// Hero artwork: branching cells, drawn in code
const cell = (x, y, r, n, turn, fill) => {
  let d = '';
  const pt = (a, k) => `${(x + Math.cos(a)*r*k).toFixed(1)} ${(y + Math.sin(a)*r*k).toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const a = turn + i*2*Math.PI/n, s = Math.PI/n, len = 1.75 + .5*Math.sin(i*2.4 + turn);
    if (!i) d += `M${pt(a - s, .8)}`;
    d += `Q${pt(a - .1, .95)} ${pt(a - .035, len)}Q${pt(a, len + .12)} ${pt(a + .035, len)}Q${pt(a + .1, .95)} ${pt(a + s, .8)}`;
  }
  return `<path d="${d}Z" fill="${fill}"/><circle cx="${x + r*.1}" cy="${y + r*.05}" r="${r*.38}" fill="#16303f" opacity=".4"/>`;
};
const art = () => `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${cell(470,70,42,8,.5,'#20465a')}${cell(800,490,50,9,.2,'#20465a')}${cell(60,470,50,8,.9,'#255066')}
  ${cell(1130,60,62,9,.1,'#2a5a72')}${cell(170,170,95,10,.3,'#33677f')}${cell(1030,370,120,11,.7,'#3b738c')}</svg>`;

const views = {
  index: () => `
    <section class="hero ${LAB.heroArt ? 'light' : ''}">${LAB.heroArt ? `<img src="${LAB.heroArt}" alt="">` : art()}
      <h1>${LAB.name}<span>${LAB.university}</span></h1></section>
    <div class="wrap"><p class="mission">${LAB.mission}</p>${pic(LAB.groupPhoto, 'the lab group', 'wide')}</div>`,
  research: () => `<div class="intro">${paras(LAB.research.intro)}</div>` + LAB.research.projects.map(p => `
    <section class="row"><div><h2>${p.title}</h2><p>${p.text}</p></div>${pic(p.photo, p.title)}</section>`).join(''),
  team: () => `
    <section class="row" style="border:0;padding-top:0"><div><h2>${LAB.pi.name}</h2><p class="role">${LAB.pi.role}</p>${paras(LAB.pi.bio)}</div>${pic(LAB.pi.photo, LAB.pi.name, 'square')}</section>
    <h2>Lab members</h2><div class="grid">${LAB.team.map(m => `<div>${pic(m.photo, m.name, 'square')}<h3>${m.name}</h3><p class="role">${m.role}</p><p>${m.bio}</p></div>`).join('')}</div>
    ${LAB.alumni.length ? `<h2>Alumni</h2>${LAB.alumni.map(m => `<p><b>${m.name}</b>, ${m.role}. Now: ${m.now}</p>`).join('')}` : ''}`,
  publications: () => `
    <div class="filters">${['All','Research','Review','Collaboration'].map((t, i) => `<button class="btn" data-type="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
    ${LAB.publications.map(p => `<article class="pub ${p.cover ? '' : 'plain'}" data-type="${p.type}">${p.cover ? `<img src="${p.cover}" alt="Journal cover">` : ''}
      <div><h2>${p.title}</h2><p>${p.authors}</p><p><i>${p.journal}</i>, ${p.year}</p>${p.link ? `<a class="btn" href="${p.link}">Read article</a>` : ''}</div></article>`).join('')}`,
  news: () => LAB.news.map(y => `<section class="news"><h2>${y.year}</h2><div>${y.items.map(n => `<h3>${n.month}</h3><p>${n.text}</p>`).join('')}</div></section>`).join(''),
  'lab-fun': () => `<div class="grid">${LAB.photos.map(p => `<figure>${pic(p.photo, p.caption)}<figcaption>${p.caption}</figcaption></figure>`).join('')}</div>`,
  contact: () => `<h2>Join our team</h2><p>${LAB.join.intro}</p>${LAB.join.openings.map(o => `<div class="opening"><h3>${o.who}</h3><p>${o.how}</p></div>`).join('')}
    <h2>Find us</h2><p>${LAB.department}, ${LAB.university}<br>${LAB.address}<br>${mail}</p>`,
};

document.title = page === 'index' ? LAB.name : `${pages[page]} | ${LAB.name}`;
document.body.classList.toggle('home', page === 'index' && !LAB.heroArt);
const links = Object.entries(LAB.links).filter(l => l[1]).map(([n, u]) => `<a href="${u}">${n}</a>`).join('');
document.body.insertAdjacentHTML('beforeend', `
  ${LAB.banner ? `<div class="banner"><span>${LAB.banner}</span><a class="btn" href="contact.html">Contact us</a></div>` : ''}
  <header><div class="bar"><a class="brand" href="index.html">${LAB.name}</a>
    <button id="menu" class="btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">${Object.entries(pages).map(([f, n]) => `<a href="${f}.html" ${f === page ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav></div></header>
  <main>${page === 'index' ? views.index() : `<div class="wrap"><h1>${page === 'contact' ? 'Contact us' : pages[page]}</h1>${views[page]()}</div>`}</main>
  <footer><div class="wrap"><p>${LAB.name}<br>${LAB.university} | ${LAB.address}</p><p>${links}</p></div></footer>`);

const menu = document.getElementById('menu');
menu.onclick = () => menu.setAttribute('aria-expanded', document.getElementById('nav').classList.toggle('open'));
const buttons = document.querySelectorAll('.filters button');
buttons.forEach(b => b.onclick = () => {
  buttons.forEach(o => o.setAttribute('aria-pressed', o === b));
  document.querySelectorAll('.pub').forEach(p => p.hidden = b.dataset.type !== 'All' && p.dataset.type !== b.dataset.type);
});
}
