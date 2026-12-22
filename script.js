document.addEventListener('DOMContentLoaded', function () {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.page-card').forEach(function (card) {
    card.addEventListener('click', function () {
      if (!lb) return;
      lbImg.src = card.dataset.full || '';
      lbCap.textContent = card.dataset.caption || '';
      lb.classList.add('open');
    });
  });

  if (lb && lbClose) {
    lbClose.addEventListener('click', function () { lb.classList.remove('open'); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  }

  document.querySelectorAll('[data-track="checkout"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (typeof fbq === 'function') {
        fbq('track', 'InitiateCheckout', { content_name: btn.dataset.product || 'Guia Pratico' });
      }
    });
  });
});