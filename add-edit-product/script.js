// Promo bar close
const promoBar = document.getElementById('promoBar');
if (promoBar) {
  const closeBtn = promoBar.querySelector('.close-promo');
  if (closeBtn) closeBtn.addEventListener('click', () => { promoBar.style.display = 'none'; });
}

// Ticker pause
const ticker = document.querySelector('.ticker-inner');
const pauseBtn = document.querySelector('.ticker-pause');
let paused = false;
if (pauseBtn && ticker) {
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    ticker.style.animationPlayState = paused ? 'paused' : 'running';
    pauseBtn.innerHTML = paused
      ? '<i class="fa-solid fa-play" style="font-size:10px"></i>'
      : '<i class="fa-solid fa-pause" style="font-size:10px"></i>';
  });
}

// Status option selection
document.querySelectorAll('.status-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.status-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });
});
