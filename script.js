// Toggle mobile menu
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Gallery modal
const gallery = document.getElementById('galleryGrid');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.querySelector('.modal-close');

gallery.addEventListener('click', (e) => {
  const item = e.target.closest('.gallery-item');
  if (!item) return;
  modalImg.src = item.querySelector('img').src;
  modalTitle.textContent = item.dataset.title;
  modalDesc.textContent = item.dataset.desc;
  modal.setAttribute('aria-hidden', 'false');
});

modalClose.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
});

// Popup contact form
const form = document.getElementById('contactForm');
const popup = document.getElementById('popup');
const popupClose = document.getElementById('popupClose');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const msg = form.message.value.trim();

  if (!name || !email || !msg) {
    alert("Mohon isi semua field sebelum mengirim.");
    return;
  }

  popup.setAttribute('aria-hidden', 'false');
  form.reset();
});

popupClose.addEventListener('click', () => {
  popup.setAttribute('aria-hidden', 'true');
});
popup.addEventListener('click', (e) => {
  if (e.target === popup) popup.setAttribute('aria-hidden', 'true');
});
