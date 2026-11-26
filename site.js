'use strict';

const videoDialog = document.querySelector('#video-dialog');
const video = videoDialog.querySelector('video');
let returnFocus = null;

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open]');
  if (!trigger) return;

  const activeDialog = trigger.closest('dialog');
  if (activeDialog) {
    activeDialog.close();
  } else {
    returnFocus = trigger;
  }

  const dialog = document.getElementById(trigger.dataset.open);
  dialog.showModal();
  if (dialog === videoDialog) {
    video.play().catch(() => {
      // Native controls remain available if playback with audio is blocked.
    });
  }
});

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    if (dialog === videoDialog) video.pause();
    if (document.querySelector('dialog[open]')) return;

    returnFocus?.focus({ preventScroll: true });
    returnFocus = null;
  });
}

const carouselPosition = document.querySelector('#carousel-position');
const carouselValue = document.querySelector('#carousel-value');
const carouselCards = document.querySelectorAll('#carousel-demo span');

function updateCarousel() {
  const position = carouselPosition.valueAsNumber;
  carouselCards.forEach((card, index) => {
    const offset = index + 1 - position;
    const distance = Math.abs(offset);
    card.style.setProperty('--x', offset);
    card.style.setProperty('--distance', distance);
    card.style.zIndex = String(Math.round(100 - distance * 10));
  });
  const readablePosition = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 }).format(position);
  carouselValue.value = readablePosition + ' / 7';
  carouselPosition.setAttribute('aria-valuetext', readablePosition + ' из 7');
}

carouselPosition.addEventListener('input', updateCarousel);
updateCarousel();
