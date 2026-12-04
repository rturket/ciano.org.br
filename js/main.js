/* ==========================================================================
   Instituto CIANO — Static Client-Side Interactions
   ========================================================================== */

(() => {
  'use strict';

  // Optional external form endpoint (e.g., Formspree or Cloudflare Worker).
  // Leave empty to use the built-in mailto + WhatsApp handoff.
  const FORM_ENDPOINT = '';
  const CONTACT_EMAIL = 'cianoinstituto@gmail.com';

  // 1. Sticky Header State
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile Navigation Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('#site-nav');

  const closeMenu = () => {
    if (!navToggle || !siteNav) return;
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // 3. Active Section Highlighting
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
  const observedIds = ['inicio', 'instituto', 'atuacao', 'projetos', 'snct', 'parceiros', 'equipe', 'editais', 'contato'];
  const sections = observedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const rawId = entry.target.id;
          const targetHref = rawId === 'snct' ? '#projetos' : rawId === 'contato' ? '' : `#${rawId}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', Boolean(targetHref) && link.getAttribute('href') === targetHref);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 4. Team Role Filter
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const teamCards = document.querySelectorAll('.team-card[data-role]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      teamCards.forEach((card) => {
        const show = role === 'all' || card.getAttribute('data-role') === role;
        card.hidden = !show;
      });
    });
  });

  // 4b. Editais Status Filter
  const editalFilterButtons = document.querySelectorAll('.filter-btn[data-edital-filter]');
  const editalCards = document.querySelectorAll('.edital-card[data-status]');
  const editaisEmpty = document.getElementById('editais-empty');

  editalFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const status = btn.getAttribute('data-edital-filter');
      editalFilterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      let visibleCount = 0;
      editalCards.forEach((card) => {
        const show = status === 'all' || card.getAttribute('data-status') === status;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (editaisEmpty) {
        editaisEmpty.hidden = visibleCount > 0;
      }
    });
  });

  // 5. SNCT Gallery Lightbox
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-item[data-lightbox-src]'));
  const lightbox = document.querySelector('#lightbox');
  const lightboxImg = document.querySelector('#lightbox-img');
  const lightboxCaption = document.querySelector('#lightbox-caption');
  const lightboxCounter = document.querySelector('#lightbox-counter');
  const lightboxCloseBtn = lightbox?.querySelector('.lightbox-close');
  const lightboxFocusables = lightbox
    ? Array.from(lightbox.querySelectorAll('button'))
    : [];
  let activeIndex = 0;
  let lastFocusedEl = null;

  const renderLightbox = (index) => {
    if (!galleryTriggers.length || !lightbox || !lightboxImg || !lightboxCaption) return;
    activeIndex = (index + galleryTriggers.length) % galleryTriggers.length;
    const item = galleryTriggers[activeIndex];
    lightboxImg.src = item.getAttribute('data-lightbox-src') || '';
    lightboxImg.alt = item.getAttribute('data-lightbox-alt') || '';
    lightboxCaption.textContent = item.getAttribute('data-lightbox-alt') || '';
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeIndex + 1} / ${galleryTriggers.length}`;
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxCloseBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  };

  if (lightbox && galleryTriggers.length) {
    galleryTriggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(idx));
    });

    lightboxCloseBtn?.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => renderLightbox(activeIndex - 1));
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => renderLightbox(activeIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowLeft') renderLightbox(activeIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(activeIndex + 1);
      if (e.key === 'Tab' && lightboxFocusables.length > 0) {
        const first = lightboxFocusables[0];
        const last = lightboxFocusables[lightboxFocusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // 6. Contact Form Submission (Static-safe mailto + optional FORM_ENDPOINT)
  const form = document.querySelector('#contact-form');
  const statusEl = document.querySelector('#form-status');

  const setStatus = (msg, type) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = `form-status ${type ? `is-${type}` : ''}`.trim();
  };

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = form.nome.value.trim();
      const sobrenome = form.sobrenome.value.trim();
      const email = form.email.value.trim();
      const assunto = form.assunto.value.trim() || 'Contato via site Instituto CIANO';
      const mensagem = form.mensagem.value.trim();

      if (!nome) {
        setStatus('Por favor, informe seu nome.', 'error');
        form.nome.focus();
        return;
      }

      if (!email || !email.includes('@')) {
        setStatus('Por favor, informe um endereço de e-mail válido.', 'error');
        form.email.focus();
        return;
      }

      if (!mensagem) {
        setStatus('Por favor, escreva sua mensagem antes de enviar.', 'error');
        form.mensagem.focus();
        return;
      }

      if (FORM_ENDPOINT) {
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ nome, sobrenome, email, assunto, mensagem })
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          form.reset();
          setStatus('Mensagem enviada com sucesso! Responderemos em breve.', 'success');
          return;
        } catch (err) {
          setStatus('Não foi possível enviar automaticamente. Abrindo seu cliente de e-mail…', 'error');
        }
      }

      const fullName = [nome, sobrenome].filter(Boolean).join(' ') || 'Visitante';
      const body = `Nome: ${fullName}\nE-mail: ${email}\n\n${mensagem}`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus(`Seu cliente de e-mail foi aberto para enviar para ${CONTACT_EMAIL}. Se preferir, utilize o botão do WhatsApp ao lado.`, 'success');
    });
  }
})();
