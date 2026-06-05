/* ============================================================
   HUVR STORE — main.js
   Lógica principal de interações
   ============================================================ */

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    setTimeout(() => document.getElementById('loader').remove(), 600);
  }, 1800);
});

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .product-card, .cat-card, .arrival-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

/* ── MENU OVERLAY ── */
const hamburger   = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu   = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => {
  menuOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});

closeMenu.addEventListener('click', () => {
  menuOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

menuOverlay.addEventListener('click', e => {
  if (e.target === menuOverlay) {
    menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── SCROLL REVEAL ── */
const reveals  = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

/* ── NOVOS DROPS — SCROLL DOTS ── */
const arrivalsScroll = document.getElementById('arrivalsScroll');
const dots           = document.querySelectorAll('.scroll-dot');

/**
 * Rola o carrossel de novos drops para o card de índice informado.
 * @param {number} index - Índice do card (0 a N-1)
 */
window.scrollToCard = function (index) {
  const card = arrivalsScroll.children[index];
  if (card) arrivalsScroll.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
};

arrivalsScroll.addEventListener('scroll', () => {
  const idx = Math.round(arrivalsScroll.scrollLeft / 300);
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
});

/* ── PRODUCT CARD TILT ── */
document.querySelectorAll('.product-card, .cat-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x =  ((e.clientX - rect.left) / rect.width  - 0.5) *  6;
    const y = -((e.clientY - rect.top)  / rect.height - 0.5) *  6;
    card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── NAV SCROLL EFFECT ── */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.background = window.scrollY > 80
    ? 'rgba(0,0,0,0.95)'
    : 'rgba(0,0,0,0.7)';
});

/* ── CARRINHO ── */

let carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

const botoesAdicionar =
    document.querySelectorAll(".product-add");

const cartBtn =
    document.getElementById("cartBtn");

function atualizarCarrinho() {

    if(cartBtn){
        cartBtn.innerText =
            `Carrinho (${carrinho.length})`;
    }

}

atualizarCarrinho();

botoesAdicionar.forEach(botao => {

    botao.addEventListener("click", () => {

        const card =
            botao.closest(".product-card");

        const nomeProduto =
            card.querySelector(".product-name").innerText;

carrinho.push({
    nome: nomeProduto,
    preco: 249.90
});
        localStorage.setItem(
            "carrinho",
            JSON.stringify(carrinho)
        );

        atualizarCarrinho();

        console.log(carrinho);

        alert(`${nomeProduto} adicionado ao carrinho!`);

    });

});