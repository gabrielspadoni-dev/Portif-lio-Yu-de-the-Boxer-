const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const progressBar = document.querySelector('.scroll-progress');
const galleryButtons = document.querySelectorAll('[data-full]');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

function setMenu(open) {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
  mainNav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) setMenu(false);
});

function updateScrollProgress() {
  if (!progressBar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const revealItems = document.querySelectorAll('.section-wrap, .timeline-entry, .opponent-card, .k-copy, .thesis-band, .visual-interlude, .gallery-item, .closing');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach((item) => {
    item.classList.add('reveal');
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

function openLightbox(button) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;
  const imagePath = button.dataset.full;
  if (!imagePath) return;
  const caption = button.dataset.caption || button.querySelector('img')?.alt || 'Imagem do projeto';
  lightboxImage.setAttribute('src', imagePath);
  lightboxImage.alt = button.querySelector('img')?.alt || caption;
  lightboxCaption.textContent = caption;
  lightbox.showModal();
  lightboxClose?.focus();
}
function closeLightbox() {
  if (!lightbox?.open) return;
  lightbox.close();
}
galleryButtons.forEach((button) => button.addEventListener('click', () => openLightbox(button)));
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox?.addEventListener('close', () => {
  if (lightboxImage) lightboxImage.removeAttribute('src');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});
