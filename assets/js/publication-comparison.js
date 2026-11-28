const comparison = document.querySelector('.comparison');
const slider = comparison.querySelector('input');
function updateComparison() {
  comparison.style.setProperty('--split', slider.value + '%');
  comparison.querySelector('.base').hidden = Number(slider.value) < 18;
  comparison.querySelector('.ours').hidden = Number(slider.value) > 82;
  slider.setAttribute('aria-valuetext', slider.value + '% baseline, ' + (100 - slider.value) + '% SR3R');
}
slider.addEventListener('input', updateComparison);
updateComparison();
slider.hidden = false;
