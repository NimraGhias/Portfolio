// Entrance
    requestAnimationFrame(() => document.getElementById('appFrame').classList.add('show'));

    // Progress bar
    const progressBar = document.getElementById('progressBar');
    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = docHeight > 0 ? (scrollTop / docHeight) * 100 + '%' : '0%';
    }
    window.addEventListener('scroll', updateProgress);
    updateProgress();

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
    function updateActiveLink() {
      let current = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    }
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // Hamburger toggle
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const mobileOverlay = document.getElementById('mobileOverlay');
    function toggleMenu() { hamburger.classList.toggle('active'); mobileNav.classList.toggle('open'); mobileOverlay.classList.toggle('show'); document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : ''; }
    hamburger.addEventListener('click', toggleMenu);
    mobileOverlay.addEventListener('click', toggleMenu);
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', toggleMenu));

    // ===== TYPEWRITER =====
    const codeSrc = [
      '// hey there, thanks for stopping by 👋',
      '',
      'const developer = {',
      "  name: 'Nimra',",
      "  role: 'Frontend Developer',",
      "  skills: ['HTML', 'CSS', 'JS', 'React'],",
      '  available: true',
      '}',
      '',
      'export default developer',
      '',
      '// Ready to build something great 🚀',
    ];

    const KEYWORDS = new Set(['const', 'export', 'default', 'true', 'false']);
    function highlightLine(text) {
      if (!text) return '';
      if (text.startsWith('//')) return '<span class="c">' + esc(text) + '</span>';
      const parts = text.split(/(\'.*?\'|".*?"|\/\/.*)/g);
      let out = '';
      for (const p of parts) {
        if (!p) continue;
        if (p.startsWith("'") || p.startsWith('"')) { out += '<span class="s">' + esc(p) + '</span>'; continue; }
        if (p.startsWith('//')) { out += '<span class="c">' + esc(p) + '</span>'; continue; }
        const words = p.split(/(\b\w+\b|[{}[\]:,=])/g);
        for (const w of words) {
          if (KEYWORDS.has(w)) out += '<span class="k">' + w + '</span>';
          else if (w === '{' || w === '}') out += '<span class="p">' + w + '</span>';
          else if (w === ':') out += '<span class="o">' + w + '</span>';
          else if (w === ',') out += '<span class="o">' + w + '</span>';
          else out += esc(w);
        }
      }
      return out;
    }
    function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

    const twOut = document.getElementById('typewriterOutput');
    let twLineIdx = 0, twCharIdx = 0, twRunning = false;

    function twStart() {
      twOut.innerHTML = '';
      twLineIdx = 0; twCharIdx = 0;
      twRunning = true;
      // Create first line
      const lineDiv = document.createElement('div');
      lineDiv.className = 'typewriter-line';
      lineDiv.innerHTML = '<span class="line-num" data-tn="' + (twLineIdx + 1) + '"></span><span class="tw-content"></span>';
      twOut.appendChild(lineDiv);
      twType();
    }

    function twType() {
      if (!twRunning) return;
      if (twLineIdx >= codeSrc.length) { twRunning = false; return; }
      const line = codeSrc[twLineIdx];
      const contentSpan = twOut.lastElementChild.querySelector('.tw-content');

      if (twCharIdx <= line.length) {
        const typed = line.slice(0, twCharIdx);
        const typedHtml = highlightLine(typed);
        const cursor = '<span class="tw-cursor">|</span>';
        contentSpan.innerHTML = typedHtml + cursor;
        twCharIdx++;
        const delay = line.startsWith('//') ? 18 : (line === '' ? 200 : 28);
        setTimeout(twType, delay);
      } else {
        // Line complete — finalize without cursor
        contentSpan.innerHTML = highlightLine(line);
        twCharIdx = 0;
        twLineIdx++;
        if (twLineIdx >= codeSrc.length) { twRunning = false; return; }
        // Create next line
        const lineDiv = document.createElement('div');
        lineDiv.className = 'typewriter-line';
        lineDiv.innerHTML = '<span class="line-num" data-tn="' + (twLineIdx + 1) + '"></span><span class="tw-content"></span>';
        twOut.appendChild(lineDiv);
        setTimeout(twType, 200);
      }
    }

    // Start typewriter on load, restart on scroll into view
    setTimeout(twStart, 400);
    const twObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !twRunning && twLineIdx >= codeSrc.length) {
          twRunning = true; twLineIdx = 0; twCharIdx = 0; twStart();
        }
      });
    }, { threshold: 0.3 });
    setTimeout(() => twObs.observe(twOut), 500);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    form.addEventListener('submit', e => {
      e.preventDefault();
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
      form.reset();
    });
  