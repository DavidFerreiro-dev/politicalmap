export function bindRegionSwitcher(activateRegion) {
  const buttons = document.querySelectorAll('.region-btn');
  let lastTouchTime = 0;

  buttons.forEach(function(button) {
    button.addEventListener('touchend', function() {
      lastTouchTime = Date.now();
      activateRegion(button);
    }, { passive: true });
    button.addEventListener('click', function() {
      if (Date.now() - lastTouchTime < 400) return;
      activateRegion(button);
    });
  });
}
