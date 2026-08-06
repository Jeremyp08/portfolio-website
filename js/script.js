(() => {
  const D = PORTFOLIO_DATA;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ============================ POPULATE STATIC TEXT ============================ */
  document.title = D.meta.siteTitle;
  document.getElementById('navMonogram').textContent = D.meta.monogram;
  document.getElementById('navName').textContent = D.meta.name;
  document.getElementById('heroName').textContent = D.meta.name;
  document.getElementById('heroSummary').textContent = D.meta.heroSummary;
  document.getElementById('heroAvailability').textContent = D.meta.availability;
  document.getElementById('heroGlyph').textContent = D.meta.monogram;
  if (D.meta.heroPhoto) {
    const photoEl = document.getElementById('heroPhoto');
    photoEl.src = D.meta.heroPhoto;
    photoEl.alt = D.meta.name;
    photoEl.classList.add('show');
    document.getElementById('heroGlyph').classList.add('hidden');
  }
  document.getElementById('aboutGlyph').textContent = D.meta.monogram;
  document.getElementById('aboutName').textContent = `Hi, I'm ${D.meta.name}`;
  document.getElementById('aboutIntro').textContent = D.about.intro;
  document.getElementById('aboutParagraph').textContent = D.about.paragraph;
  document.getElementById('footerName').textContent = D.meta.name;
  document.getElementById('year').textContent = new Date().getFullYear();

  if (D.about.photo) {
    const frame = document.getElementById('aboutFrame');
    const img = document.createElement('img');
    img.src = D.about.photo;
    img.alt = D.meta.name;
    frame.prepend(img);
    document.getElementById('aboutGlyph').closest('.avatar-ring').style.display = 'none';
  }

  /* ============================ SOCIAL LINKS ============================ */
  function socialHTML() {
    const items = [
      { key: 'github', url: D.social.github, icon: ICONS.github },
      { key: 'linkedin', url: D.social.linkedin, icon: ICONS.linkedin },
      { key: 'instagram', url: D.social.instagram, icon: ICONS.instagram },
    ];
    return items
      .filter(i => i.url)
      .map(i => `<a class="icon-btn" href="${i.url}" target="_blank" rel="noopener" aria-label="${i.key}">${i.icon}</a>`)
      .join('');
  }
  document.getElementById('heroSocial').innerHTML = socialHTML();
  document.getElementById('footerSocial').innerHTML = socialHTML();

  /* ============================ ABOUT INFO CARDS ============================ */
  document.getElementById('infoGrid').innerHTML = D.about.infoCards.map(c => `
    <div class="info-card">
      <span class="k">${c.label}</span>
      <span class="v">${c.value}</span>
    </div>
  `).join('');

  /* ============================ ROLE TYPEWRITER ============================ */
  const heroRoleEl = document.getElementById('heroRole');
  (function roleTyping() {
    const text = D.meta.role;
    let i = 0, deleting = false;
    heroRoleEl.innerHTML = `<span id="roleText"></span><span class="cursor"></span>`;
    const span = document.getElementById('roleText');
    function step() {
      span.textContent = text.slice(0, i);
      if (!deleting && i < text.length) { i++; setTimeout(step, 42); }
      else if (!deleting && i === text.length) { deleting = true; setTimeout(step, 2400); }
      else if (deleting && i > 0) { i--; setTimeout(step, 20); }
      else { deleting = false; setTimeout(step, 500); }
    }
    step();
  })();

  /* ============================ SCROLL REVEAL ============================ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');

      if (entry.target.id === 'skillsGrid') animateBars(entry.target);
      if (entry.target.id === 'statsGrid') {
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
      }
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  /* ============================ SKILLS ============================ */
  const skillTabs = document.getElementById('skillTabs');
  const skillsGrid = document.getElementById('skillsGrid');
  const allCatName = 'All';
  const categories = [allCatName, ...D.skills.categories.map(c => c.name)];

  function renderSkills(filter) {
    const items = filter === allCatName
      ? D.skills.categories.flatMap(c => c.items)
      : (D.skills.categories.find(c => c.name === filter)?.items || []);

    skillsGrid.innerHTML = items.map(s => `
      <div class="skill-card">
        <div class="skill-top">
          <span class="skill-tagbox"><img src="${s.icon}" alt="${s.name}" loading="lazy"></span>
          <span class="skill-name">${s.name}</span>
        </div>
        <div class="skill-bar"><i data-level="${s.level}"></i></div>
        <div class="skill-pct">${s.level}%</div>
      </div>
    `).join('');
    skillsGrid.classList.remove('in');
    requestAnimationFrame(() => {
      revealObserver.observe(skillsGrid);
    });
  }

  skillTabs.innerHTML = categories.map((c, i) => `
    <button class="skill-tab ${i === 0 ? 'active' : ''}" data-cat="${c}">${c}</button>
  `).join('');
  skillTabs.addEventListener('click', e => {
    const btn = e.target.closest('.skill-tab');
    if (!btn) return;
    skillTabs.querySelectorAll('.skill-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.cat);
  });
  renderSkills(allCatName);

  function animateBars(container) {
    container.querySelectorAll('.skill-bar i').forEach(bar => {
      const level = bar.dataset.level;
      requestAnimationFrame(() => { bar.style.width = level + '%'; });
    });
  }

  /* ============================ PROJECTS ============================ */
  const filterRow = document.getElementById('filterRow');
  const projectsGrid = document.getElementById('projectsGrid');
  const catLabels = { all: 'All', web: 'Web Application', ai: 'AI & Web', security: 'Security' };
  const projectCats = ['all', ...new Set(D.projects.map(p => p.category))];

  function projectCard(p, i) {
    return `
      <div class="project-card" data-cat="${p.category}" data-index="${i}">
        <div class="project-thumb ${p.accent}">
          ${p.thumbnail
            ? `<img src="${p.thumbnail}" alt="${p.title}" class="project-thumb-img" loading="lazy">`
            : `<span class="project-glyph">${p.glyph}</span>`}
          <span class="project-cat">${catLabels[p.category] || p.category}</span>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-tags">${p.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
          <div class="project-links">
            <a href="${p.demo}" target="_blank" rel="noopener">${ICONS.external} Demo</a>
            <a href="${p.github}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>
            <button type="button" class="project-detail-btn">${ICONS.badge} Details</button>
          </div>
        </div>
      </div>
    `;
  }

  let currentProjectList = D.projects;

  function renderProjects(filter) {
    currentProjectList = filter === 'all' ? D.projects : D.projects.filter(p => p.category === filter);
    projectsGrid.innerHTML = currentProjectList.map(projectCard).join('');
    projectsGrid.classList.remove('in');
    requestAnimationFrame(() => revealObserver.observe(projectsGrid));
  }

  filterRow.innerHTML = projectCats.map((c, i) => `
    <button class="filter-btn ${i === 0 ? 'active' : ''}" data-cat="${c}">${catLabels[c] || c}</button>
  `).join('');
  filterRow.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterRow.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.cat);
  });
  renderProjects('all');

  /* ============================ TIMELINE ============================ */
  const typeColors = { education: 'tl-type-edu', skill: 'tl-type-skill', experience: 'tl-type-exp', achievement: 'tl-type-ach' };
  const typeLabels = { education: 'Education', skill: 'Learning', experience: 'Experience', achievement: 'Achievement' };
  document.getElementById('timeline').innerHTML = D.timeline.map(t => `
    <div class="tl-item reveal">
      <div class="tl-card ${t.type ? 'tl-card-' + t.type : ''}">
        <div class="tl-card-top">
          ${t.icon ? `<span class="tl-icon">${t.icon}</span>` : ''}
          <div class="tl-meta">
            <span class="tl-year">${t.year}</span>
            ${t.type ? `<span class="tl-badge ${typeColors[t.type] || ''}">${typeLabels[t.type] || t.type}</span>` : ''}
          </div>
        </div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </div>
      <div class="tl-dot ${t.type ? 'tl-dot-' + t.type : ''}"></div>
      <div></div>
    </div>
  `).join('');

  /* ============================ STATS ============================ */
  document.getElementById('statsGrid').innerHTML = D.stats.map(s => `
    <div class="stat-card">
      <div class="stat-icon">${ICONS[s.icon] || ICONS.code}</div>
      <div class="stat-num"><span data-count="${s.value}">0</span>${s.suffix}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur;
    }, 28);
  }

  /* ============================ CERTIFICATES ============================ */
  document.getElementById('certGrid').innerHTML = D.certificates.map((c, i) => `
    <div class="cert-card" data-index="${i}">
      <div class="cert-visual">
        ${c.image ? `<img src="${c.image}" alt="${c.title}" class="cert-thumb-img" loading="lazy">` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 15c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6z"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/></svg>`}
        <div class="cert-overlay">
          <span>View Certificate</span>
        </div>
      </div>
      <div class="cert-body">
        <h3>${c.title}</h3>
        <div class="meta-row">
          <span class="issuer">${c.issuer}</span>
          <span class="date">${c.date}</span>
        </div>
        <span class="type-tag">${c.type}</span>
      </div>
    </div>
  `).join('');

  const certModal = document.getElementById('certModal');
  document.getElementById('certGrid').addEventListener('click', e => {
    const card = e.target.closest('.cert-card');
    if (!card) return;
    const c = D.certificates[card.dataset.index];
    
    const imgEl = document.getElementById('modalCertImg');
    if (c.image) {
      imgEl.src = c.image;
      imgEl.style.display = 'block';
    } else {
      imgEl.style.display = 'none';
    }
    document.getElementById('modalType').textContent = c.type;
    document.getElementById('modalTitle').textContent = c.title;
    document.getElementById('modalIssuer').textContent = c.issuer;
    document.getElementById('modalDate').textContent = c.date;
    document.getElementById('modalCertId').textContent = c.certId || '';
    document.getElementById('modalCertDetails').textContent = c.details || '';
    certModal.classList.add('open');
  });
  document.getElementById('modalClose').addEventListener('click', () => certModal.classList.remove('open'));
  certModal.addEventListener('click', e => { if (e.target === certModal) certModal.classList.remove('open'); });

  /* ============================ PROJECT GALLERY SLIDER ============================ */
  function renderGallery(el, shots, title) {
    let idx = 0;
    el.innerHTML = `
      <div class="pg-viewport">
        <div class="pg-track">
          ${shots.map(s => `
            <figure class="pg-slide">
              <img src="${s.src}" alt="${s.caption || title}" loading="lazy">
              <figcaption>${s.caption || ''}</figcaption>
            </figure>
          `).join('')}
        </div>
        ${shots.length > 1 ? `
          <button type="button" class="pg-nav pg-prev" aria-label="Previous screenshot">${ICONS.chevronLeft || '‹'}</button>
          <button type="button" class="pg-nav pg-next" aria-label="Next screenshot">${ICONS.chevronRight || '›'}</button>
        ` : ''}
      </div>
      ${shots.length > 1 ? `
        <div class="pg-dots">
          ${shots.map((_, i) => `<button type="button" class="pg-dot ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Go to slide ${i + 1}"></button>`).join('')}
        </div>
      ` : ''}
    `;

    const track = el.querySelector('.pg-track');
    const dots = el.querySelectorAll('.pg-dot');

    function goTo(i) {
      idx = (i + shots.length) % shots.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('active', di === idx));
    }

    const prevBtn = el.querySelector('.pg-prev');
    const nextBtn = el.querySelector('.pg-next');
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(idx + 1));
    dots.forEach(d => d.addEventListener('click', () => goTo(Number(d.dataset.i))));

    // swipe support
    let startX = null;
    const viewport = el.querySelector('.pg-viewport');
    viewport.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(idx + (dx < 0 ? 1 : -1));
      startX = null;
    });

    // click image to open full size
    track.querySelectorAll('img').forEach(img => {
      img.addEventListener('click', () => window.open(img.src, '_blank', 'noopener'));
    });
  }

  /* ============================ PROJECT DETAIL MODAL ============================ */
  const projectModal = document.getElementById('projectModal');
  projectsGrid.addEventListener('click', e => {
    const btn = e.target.closest('.project-detail-btn');
    if (!btn) return;
    const card = btn.closest('.project-card');
    const p = currentProjectList[Number(card.dataset.index)];
    if (!p) return;

    document.getElementById('pmCategory').textContent = catLabels[p.category] || p.category;
    document.getElementById('pmGlyph').textContent = p.glyph;
    document.getElementById('pmVisual').className = `modal-visual project-thumb ${p.accent}`;
    document.getElementById('pmTitle').textContent = p.title;
    document.getElementById('pmDetails').textContent = p.details || p.summary;

    const visualEl = document.getElementById('pmVisual');
    const galleryEl = document.getElementById('pmGallery');
    if (p.screenshots && p.screenshots.length) {
      visualEl.style.display = 'none';
      renderGallery(galleryEl, p.screenshots, p.title);
      galleryEl.style.display = '';
    } else {
      visualEl.style.display = '';
      galleryEl.innerHTML = '';
      galleryEl.style.display = 'none';
    }

    document.getElementById('pmHighlights').innerHTML = (p.highlights || [])
      .map(h => `<li>${h}</li>`).join('');
    document.getElementById('pmTags').innerHTML = p.tags.map(t => `<span class="chip">${t}</span>`).join('');

    const demoBtn = document.getElementById('pmDemo');
    demoBtn.href = p.demo;
    demoBtn.style.display = p.demo ? '' : 'none';

    const githubBtn = document.getElementById('pmGithub');
    githubBtn.href = p.github;
    githubBtn.innerHTML = `${ICONS.github} GitHub`;
    githubBtn.style.display = p.github ? '' : 'none';

    projectModal.classList.add('open');
  });
  document.getElementById('projectModalClose').addEventListener('click', () => projectModal.classList.remove('open'));
  projectModal.addEventListener('click', e => { if (e.target === projectModal) projectModal.classList.remove('open'); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    certModal.classList.remove('open');
    projectModal.classList.remove('open');
  });

  /* ============================ CONTACT ============================ */
  function socialContactCards() {
    const items = [
      { key: 'linkedin', url: D.social.linkedin, icon: ICONS.linkedin, label: 'LinkedIn', cls: 'ic-linkedin', value: D.meta.name },
      { key: 'whatsapp', url: D.social.whatsapp ? `https://wa.me/${D.social.whatsapp}` : '', icon: ICONS.whatsapp, label: 'WhatsApp', cls: 'ic-whatsapp', value: D.social.whatsapp ? `+${D.social.whatsapp}` : '' },
    ];
    return items.filter(i => i.url).map(i => `
      <a class="contact-card" href="${i.url}" target="_blank" rel="noopener">
        <div class="ic ${i.cls}">${i.icon}</div>
        <div>
          <div class="lbl">${i.label}</div>
          <div class="val">${i.value}</div>
        </div>
      </a>
    `).join('');
  }
  function prettySocialHandle(url) {
    if (!url) return '';
    try {
      const u = new URL(url);
      const path = u.pathname.replace(/\/$/, '').replace(/^\//, '');
      return path ? `@${path}` : u.hostname;
    } catch { return url; }
  }

  document.getElementById('contactCol').innerHTML = `
    <div class="contact-intro">
      <h3>Let's Connect</h3>
      <p>${D.contact.intro}</p>
    </div>
    <div class="contact-card">
      <div class="ic">${ICONS.mail}</div>
      <div>
        <div class="lbl">Email</div>
        <div class="val copy" id="copyEmail">${D.contact.email}</div>
      </div>
    </div>
    ${socialContactCards()}
  `;
  const copyEmailEl = document.getElementById('copyEmail');
  copyEmailEl.addEventListener('click', () => {
    navigator.clipboard?.writeText(D.contact.email).then(() => {
      const original = copyEmailEl.textContent;
      copyEmailEl.textContent = 'Copied ✓';
      setTimeout(() => { copyEmailEl.textContent = original; }, 1600);
    });
  });

  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || 'Inquiry from portfolio website';
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email address, and message.';
      formStatus.className = 'form-status err';
      return;
    }

    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

    formStatus.textContent = 'Opening your email client...';
    formStatus.className = 'form-status ok';
    form.reset();
  });

  /* ============================ NAV: SCROLL & DRAWER ============================ */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');
  const toTop = document.getElementById('toTop');

  let scrollRaf = null;
  window.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      nav.classList.toggle('scrolled', window.scrollY > 12);
      toTop.classList.toggle('show', window.scrollY > 600);
      scrollRaf = null;
    });
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    const open = navDrawer.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navDrawer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const navLinks = document.querySelectorAll('.nav-links a, .nav-drawer a');
  const sections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(s => navObserver.observe(s));

  /* ============================ MAGNETIC BUTTONS ============================ */
  if (isFinePointer) {
    document.querySelectorAll('.btn-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ============================ SCROLL REVEAL OBSERVE ============================ */
  document.querySelectorAll('.reveal, .reveal-stagger, .tl-item').forEach(el => revealObserver.observe(el));

  /* ============================ CURSOR-GLOW ============================ */
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && isFinePointer) {
    let glowRaf = null;
    window.addEventListener('mousemove', (e) => {
      cursorGlow.classList.add('active');
      if (glowRaf) return;
      glowRaf = requestAnimationFrame(() => {
        cursorGlow.style.setProperty('--gx', `${e.clientX}px`);
        cursorGlow.style.setProperty('--gy', `${e.clientY}px`);
        glowRaf = null;
      });
    });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
  }

  /* ============================ BUTTON RIPPLE ============================ */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.4;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  /* ============================ PROJECT CARD 3D TILT ============================ */
  if (isFinePointer) {
    projectsGrid.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.project-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -10;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    projectsGrid.addEventListener('mouseleave', (e) => {
      const card = e.target.closest('.project-card');
      if (card) card.style.transform = '';
    }, true);
    projectsGrid.addEventListener('mouseout', (e) => {
      const card = e.target.closest('.project-card');
      const related = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.project-card') : null;
      if (card && card !== related && !card.contains(e.relatedTarget)) {
        card.style.transform = '';
      }
    });
  }

})();
