/* ============================================================
   LEITECH SYSTEMS SOLUTION — Main JavaScript
   Inspire · Innovate · Secure
   ============================================================ */

/* ── PRELOADER ── */
(function () {
  const preloader = document.getElementById('preloader');
  const percentEl = document.querySelector('.pre-percent');
  let count = 0;

  const counter = setInterval(function () {
    count += Math.floor(Math.random() * 12) + 4;
    if (count >= 100) {
      count = 100;
      clearInterval(counter);
    }
    if (percentEl) percentEl.textContent = count + '%';
  }, 80);

  window.addEventListener('load', function () {
    setTimeout(function () {
      if (preloader) preloader.classList.add('done');
    }, 500);
  });
})();

/* ── CUSTOM CURSOR ── */
(function () {
  const cur  = document.getElementById('cur');
  const ring = document.getElementById('curRing');
  if (!cur || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      cur.style.transform  = 'translate(-50%,-50%) scale(2)';
      ring.style.width     = '54px';
      ring.style.height    = '54px';
    });
    el.addEventListener('mouseleave', function () {
      cur.style.transform  = 'translate(-50%,-50%) scale(1)';
      ring.style.width     = '38px';
      ring.style.height    = '38px';
    });
  });
})();

/* ── NAV SCROLL SHRINK ── */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
})();

/* ── PAGE TRANSITION PRELOADER ── */
function navTransition(e, href) {
  e.preventDefault();
  const preloader = document.getElementById('preloader');
  if (!preloader) return window.location = href;
  
  // Show preloader
  preloader.classList.remove('done');
  document.body.style.overflow = 'hidden';
  
  // Reset and animate
  const percentEl = document.querySelector('.pre-percent');
  let count = 0;
  const counter = setInterval(() => {
    count += Math.floor(Math.random() * 12) + 4;
    if (count >= 100) {
      count = 100;
      clearInterval(counter);
      setTimeout(() => {
        window.location = href;
      }, 400);
    }
    if (percentEl) percentEl.textContent = count + '%';
  }, 60);

  return false;
}

/* ── MOBILE MENU ── */
function openMob() {
  document.getElementById('mobMenu').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMob() {
  document.getElementById('mobMenu').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── INTERCEPT NAV LINKS ── */
document.addEventListener('DOMContentLoaded', function () {
document.querySelectorAll('.nav-links a[href]:not([href="index.html"]), .mob-menu a[href]:not([href="index.html"])').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#' && href !== 'index.html') {
        e.preventDefault();
        window.location.href = href; // Bypass preloader for testing
      }
    });
  });
});

/* ── LIGHTBOX ── */
var lbImgs = [
  { src: 'img09.jpg', cap: 'Solar — Commercial Roof' },
  { src: 'img01.jpg', cap: 'Team on Site' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.31 AM.jpeg', cap: 'Solar Project Installation 1' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.32 AM (1).jpeg', cap: 'Solar Project Installation 2' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.32 AM (2).jpeg', cap: 'Solar Project Installation 3' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.32 AM.jpeg', cap: 'Solar Project Installation 4' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.36 AM (1).jpeg', cap: 'Solar Project Installation 5' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.37 AM (1).jpeg', cap: 'Solar Project Installation 6' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.37 AM (2).jpeg', cap: 'Solar Project Installation 7' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.37 AM (3).jpeg', cap: 'Solar Project Installation 8' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.38 AM (2).jpeg', cap: 'Solar Project Installation 9' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.38 AM.jpeg', cap: 'Solar Project Installation 10' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.39 AM (1).jpeg', cap: 'Solar Project Installation 11' },
{ src: 'WhatsApp Image 2026-04-15 at 11.30.39 AM (2).jpeg', cap: 'Solar Project Installation 12' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.40 AM (2).jpeg', cap: 'Solar Project Installation 13' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.41 AM (1).jpeg', cap: 'Solar Project Installation 14' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.42 AM (1).jpeg', cap: 'Solar Project Installation 15' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.42 AM.jpeg', cap: 'Solar Project Installation 16' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.43 AM (1).jpeg', cap: 'Solar Project Installation 17' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.43 AM.jpeg', cap: 'Solar Project Installation 18' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.44 AM.jpeg', cap: 'Solar Project Installation 19' },
  { src: 'WhatsApp Image 2026-04-15 at 11.30.45 AM (1).jpeg', cap: 'Solar Project Installation 20' }
];
var lbIdx = 0;

function openLB(i) {
  lbIdx = i;
  var img = document.getElementById('lb-img');
  var cap = document.getElementById('lb-cap');
  var ctr = document.getElementById('lb-counter');
  img.src = lbImgs[i].src;
  if (cap) cap.textContent = lbImgs[i].cap;
  if (ctr) ctr.textContent = (i + 1) + ' / ' + lbImgs.length;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLB() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function lbNav(d) {
  lbIdx = (lbIdx + d + lbImgs.length) % lbImgs.length;
  openLB(lbIdx);
}

document.addEventListener('DOMContentLoaded', function () {
  var lb = document.getElementById('lightbox');
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLB();
    });
  }
});

document.addEventListener('keydown', function (e) {
  var lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'Escape')      closeLB();
    if (e.key === 'ArrowRight')  lbNav(1);
    if (e.key === 'ArrowLeft')   lbNav(-1);
  }
});

/* ── FAQ ACCORDION ── */
function faqToggle(btn) {
  var item = btn.closest('.faq-item');
  var isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(function (i) {
    i.classList.remove('open');
  });
  if (!isOpen) item.classList.add('open');
}

/* ── CONTACT FORM ── */
function submitForm(btn) {
  btn.textContent = '✓ Sent! We\'ll be in touch shortly.';
  btn.style.background = 'linear-gradient(135deg,#27c93f,#1fa832)';
  setTimeout(function () {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
  }, 4000);
}

/* ── SCROLL REVEAL ── */
(function () {
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('on');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.rev').forEach(function (el) {
    obs.observe(el);
  });
})();
