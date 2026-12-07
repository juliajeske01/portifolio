/* ========================================
   Menu Mobile
   ======================================== */
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  mobileMenuBtn.setAttribute(
    'aria-expanded',
    navLinks.classList.contains('active')
  );
});

// Fecha o menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ========================================
   Reveal on Scroll (Intersection Observer)
   ======================================== */
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

/* ========================================
   Formulário de Contato (simulação)
   ======================================== */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const btn = contactForm.querySelector('button');
  const originalText = btn.textContent;

  btn.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    alert('Mensagem enviada com sucesso! Retornarei em breve.');
    contactForm.reset();
    btn.textContent = originalText;
    btn.disabled = false;
  }, 1500);
});

/* ========================================
   Efeito Tilt nos Cards de Projeto
   ======================================== */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ========================================
   Atualiza ano automático no footer
   ======================================== */
const yearEl = document.querySelector('footer p');
if (yearEl) {
  const currentYear = new Date().getFullYear();
  if (!yearEl.textContent.includes(currentYear)) {
    yearEl.textContent = yearEl.textContent.replace('2024', currentYear);
  }
}