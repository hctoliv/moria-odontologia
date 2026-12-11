// Sem zoom no celular (pinça e toque duplo), sem listener touchmove.
['gesturestart','gesturechange','gestureend'].forEach(function (ev) {
  document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
});
