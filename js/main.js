/* ==========================================================================
   main.js — Navigation, Scroll Reveal, 3D Hero Parallax & Services Hub
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Shadow on Scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Drawer Toggle
  const toggleBtn = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (toggleBtn && mobileDrawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.classList.toggle('open');
      mobileDrawer.classList.toggle('open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('open');
        mobileDrawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Scroll-Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Interactive 3D ParaRobo Logo Mouse-Tilt Parallax (Home Page)
  const logoStage = document.getElementById('logo3dStage');
  if (logoStage && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    logoStage.addEventListener('mousemove', (e) => {
      const rect = logoStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 22;
      const rotateX = -y * 22;
      logoStage.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    logoStage.addEventListener('mouseleave', () => {
      logoStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // 4b. Subtle 3D Hover Tilt for Cards (Desktop, Motion-Safe)
  const tiltCards = document.querySelectorAll('.card, .timeline-card, .tech-item, .client-card');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) translateY(-6px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 5. Interactive Hub-and-Spoke Services Map (Services Page)
  const serviceNodes = document.querySelectorAll('.service-node');
  const detailTitle = document.getElementById('serviceDetailTitle');
  const detailDesc = document.getElementById('serviceDetailDesc');

  if (serviceNodes.length > 0 && detailTitle && detailDesc) {
    const activateNode = (node) => {
      const targetId = node.dataset.service;
      serviceNodes.forEach((n) => n.classList.remove('active'));
      document.querySelectorAll('.hub-line').forEach((l) => l.classList.remove('active'));

      node.classList.add('active');
      const line = document.querySelector(`.hub-line[data-line="${targetId}"]`);
      if (line) line.classList.add('active');

      detailTitle.textContent = node.dataset.title;
      detailDesc.textContent = node.dataset.desc;
    };

    serviceNodes.forEach((node) => {
      node.addEventListener('click', () => activateNode(node));
      node.addEventListener('mouseenter', () => activateNode(node));
    });
  }

  // 6. Seamless Rotating Tech Stack Marquee + Pause on Card Hover
  const techTrack = document.getElementById('techTrack');
  if (techTrack) {
    // Duplicate items once for a seamless -50% infinite loop
    const originalCards = Array.from(techTrack.children);
    originalCards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      techTrack.appendChild(clone);
    });

    // Pause when hovering any card, resume when moving away
    techTrack.querySelectorAll('.tech-item').forEach((card) => {
      card.addEventListener('mouseenter', () => techTrack.classList.add('paused'));
      card.addEventListener('mouseleave', () => techTrack.classList.remove('paused'));
    });
  }
});
