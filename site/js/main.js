/* ===== L&Y Lab: comportamentos ===== */
document.addEventListener('DOMContentLoaded', () => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Rolagem suave com inércia (Lenis) */
  let lenis = null;
  const progress = document.getElementById('progress');
  const heroBox = document.querySelector('.hero .container');
  const onScrollFx = y => {
    progress.style.transform = `scaleX(${y / Math.max(document.documentElement.scrollHeight - innerHeight, 1)})`;
    if (!reduce && y < innerHeight) {            /* parallax sutil do hero */
      heroBox.style.transform = `translateY(${y * .12}px)`;
      heroBox.style.opacity = Math.max(1 - y / (innerHeight * .9), 0);
    }
  };
  if (!reduce && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', e => { onScrollFx(e.scroll); });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  } else {
    addEventListener('scroll', () => onScrollFx(scrollY), { passive: true });
  }
  /* Links de âncora com rolagem animada */
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const el = id.length > 1 && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const target = id === '#inicio' ? 0 : el;
    lenis ? lenis.scrollTo(target, { offset: -72, duration: 1.4 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  }));

  /* Animações de scroll (AOS) */
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60, disable: reduce });

  /* Header com blur ao rolar */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Destaca no menu a seção que está visível */
  const navLinks = [...document.querySelectorAll('#menu .nav-link')];
  const navSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const setActiveLink = id => {
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveLink(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    navSections.forEach(section => sectionObserver.observe(section));
  }

  /* Fecha o menu mobile ao clicar em um link */
  const menu = document.getElementById('menu');
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    bootstrap.Collapse.getInstance(menu)?.hide();
  }));

  /* Parallax suave dos brilhos do hero */
  const hero = document.querySelector('.hero');
  if (!reduce && matchMedia('(hover:hover)').matches) {
    hero.addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      hero.querySelectorAll('.glow').forEach(g => g.style.transform = `translate(${x * g.dataset.depth}px,${y * g.dataset.depth}px)`);
    });
  }

  /* Formulário: coleta os dados, permite revisar e só então abre o WhatsApp */
  const WHATSAPP = '5512996336729'; /* 55 + DDD + número */
  const form = document.getElementById('form');
  const confirmation = document.getElementById('confirmacao-contato');
  const summary = document.getElementById('resumo-contato');
  const editButton = document.getElementById('editar-contato');
  const confirmButton = document.getElementById('confirmar-whatsapp');
  let whatsappMessage = '';

  const value = id => document.getElementById(id).value.trim();

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;

    const fields = [
      ['Nome', value('nome')],
      ['Telefone', value('tel')],
      ['E-mail', value('email')],
      ['Serviço', value('servico')],
      ['Sobre o projeto', value('mensagem')]
    ].filter(([, content]) => content);

    whatsappMessage = [
      'Olá, L&Y Lab! Vim pelo site e gostaria de um orçamento.',
      '',
      'INFORMAÇÕES DO CONTATO',
      ...fields.map(([label, content]) => `${label}: ${content}`)
    ].join('\n');

    summary.replaceChildren();
    fields.forEach(([label, content]) => {
      const line = document.createElement('p');
      line.className = 'mb-2';
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      const span = document.createElement('span');
      span.textContent = content;
      line.append(strong, span);
      summary.appendChild(line);
    });

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  });

  editButton.addEventListener('click', () => {
    confirmation.hidden = true;
    form.hidden = false;
    document.getElementById('nome').focus();
  });

  confirmButton.addEventListener('click', () => {
    if (!whatsappMessage) return;
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
