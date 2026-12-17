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

  /* Fecha o menu mobile ao clicar em um link */
  const menu = document.getElementById('menu');
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    bootstrap.Collapse.getInstance(menu)?.hide();
  }));

  /* Contadores animados */
  const run = el => {
    const end = +el.dataset.count, t0 = performance.now(), d = 1400;
    const step = t => { const p = Math.min((t - t0) / d, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    reduce ? el.textContent = end : requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
  document.querySelectorAll('.counter').forEach(c => io.observe(c));

  /* Parallax suave dos brilhos do hero */
  const hero = document.querySelector('.hero');
  if (!reduce && matchMedia('(hover:hover)').matches) {
    hero.addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      hero.querySelectorAll('.glow').forEach(g => g.style.transform = `translate(${x * g.dataset.depth}px,${y * g.dataset.depth}px)`);
    });
  }

  /* Formulário: validação do Bootstrap + envio por e-mail (FormSubmit) */
  const EMAIL_DESTINO = 'lylab.webdev@gmail.com';   /* EDITAR: e-mail que recebe as mensagens */
  const form = document.getElementById('form'), ok = document.getElementById('ok'),
        erro = document.getElementById('erro'), btn = document.getElementById('enviar');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    ok.classList.add('d-none'); erro.classList.add('d-none');
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;
    const dados = Object.fromEntries(new FormData(form));
    if (dados._honey) return;                          /* anti-spam */
    dados._subject = 'Novo contato pelo site L&Y Lab';
    dados._captcha = 'false'; dados._template = 'table';
    btn.disabled = true; btn.textContent = 'Enviando...';
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + EMAIL_DESTINO, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(dados)
      });
      const res = await r.json();
      if (!r.ok || res.success === 'false') throw new Error();
      ok.classList.remove('d-none'); form.reset(); form.classList.remove('was-validated');
    } catch { erro.classList.remove('d-none'); }
    btn.disabled = false; btn.textContent = 'Enviar mensagem';
  });
});
