 // ── Custom Cursor ──
    const dot  = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function animCursor() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animCursor);
    })();
    document.querySelectorAll('a, button, .tab-btn, .menu-card, .social-btn').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });
 
    // ── Progress Bar ──
    const pb = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
      pb.style.width = pct + '%';
    });
 
    // ── Navbar ──
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
    });
 
    // ── Hero parallax load ──
    document.getElementById('hero').classList.add('loaded');
 
    // ── Hamburger / Mobile Menu ──
    const hamburger   = document.getElementById('hamburger');
    const mobileMenu  = document.getElementById('mobileMenu');
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-link').forEach(l => {
      l.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
 
    // ── Menu Tabs ──
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      });
    });
 
    // ── Scroll Reveal ──
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
 
    // ── Parallax Hero BG ──
    const expBg = document.getElementById('parallaxBg');
    window.addEventListener('scroll', () => {
      const rect = document.getElementById('experience').getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const pct = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        expBg.style.transform = `translateY(${(pct - 0.5) * 80}px)`;
      }
    });
 
    // ── Marquee Build ──
    const items = ['Fine Dining', 'Culinary Excellence', 'Mediterranean Flavors', 'Crafted With Passion', 'Private Dining', 'Award Winning Chefs', 'Seasonal Ingredients', 'Unforgettable Evenings'];
    const track = document.getElementById('marqueeTrack');
    const build = [...items, ...items, ...items, ...items].map(t =>
      `<div class="marquee-item">${t}<div class="marquee-dot"></div></div>`).join('');
    track.innerHTML = build;
 
    // ── Testimonials Build ──
    const reviews = [
      { stars: '★★★★★', text: 'A truly transcendent dining experience. Every single dish told a story, and the service was impeccable from start to finish.', author: 'Sarah M. — Verified Guest' },
      { stars: '★★★★★', text: 'The Wagyu tenderloin was unlike anything I\'ve tasted before. SAVEUR has redefined what fine dining means to me.', author: 'Ahmed K. — Verified Guest' },
      { stars: '★★★★☆', text: 'Stunning atmosphere, creative menu and a wine pairing that was absolutely spot on. Will be back for every special occasion.', author: 'Marie L. — Verified Guest' },
      { stars: '★★★★★', text: 'We celebrated our anniversary here and the team went above and beyond to make it magical. Highly recommended.', author: 'Omar & Dina — Verified Guests' },
      { stars: '★★★★★', text: 'The chocolate soufflé alone is worth the visit. Warm, perfectly risen, absolutely divine.', author: 'Fatima H. — Verified Guest' },
      { stars: '★★★★★', text: 'From the moment we walked in, we felt like royalty. The ambience, the food, the staff — perfection.', author: 'James W. — Verified Guest' },
    ];
    const tTrack = document.getElementById('testimonialsTrack');
    const doubled = [...reviews, ...reviews].map(r =>
      `<div class="t-card">
        <div class="t-stars">${r.stars}</div>
        <p class="t-text">${r.text}</p>
        <p class="t-author">${r.author}</p>
      </div>`).join('');
    tTrack.innerHTML = doubled;