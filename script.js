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
   Formulário de Contato (Web3Forms)
   ======================================== */
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("Submit capturado com sucesso!");

    const btn = document.getElementById("submit-btn");
    btn.disabled = true;
    btn.textContent = "Enviando...";

    const formData = new FormData(form);
    const json = JSON.stringify(Object.fromEntries(formData));

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const result = await response.json();
      console.log("Resposta:", result);

      if (result.success) {
        alert("Mensagem enviada com sucesso!");
        form.reset();
      } else {
        alert("Erro: " + result.message);
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Falha de conexão ao enviar.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Enviar";
    }
  });
} else {
  console.error("Formulário #contact-form não encontrado no HTML!");
}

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