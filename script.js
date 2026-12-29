// 1. Abrir y cerrar las notas adhesivas
document.querySelectorAll('.postit').forEach((nota) => {
  nota.addEventListener('click', () => {
    nota.classList.toggle('abierta');
  });
});

// 2. Visor de fotos (Lightbox)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.collage .polaroid').forEach((polaroid) => {
  polaroid.addEventListener('click', () => {
    const img = polaroid.querySelector('img');
    lightboxImg.src = img.src;
    lightboxCaption.textContent = polaroid.dataset.caption || '';
    lightbox.classList.add('activo');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function cerrarLightbox() {
  lightbox.classList.remove('activo');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightboxClose.addEventListener('click', cerrarLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) cerrarLightbox();
});