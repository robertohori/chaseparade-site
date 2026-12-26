// The header picture, moving: the same street as the still, drawn live. Without scripts, or when the visitor
// asked for less motion, the still picture stays.
(() => {
  const header = document.querySelector('header'), picture = header && header.querySelector('picture');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 680px)');
  if (!picture || calm.matches || typeof skyShot !== 'function') return;
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.height = 348;
  canvas.setAttribute('aria-hidden', 'true');
  // Placed here and not only in the style sheet: a browser holding an older style sheet would otherwise show the
  // canvas loose in the page.
  canvas.style.cssText = 'position:absolute;inset:0;left:0;top:0;width:100%;height:100%;image-rendering:pixelated';
  let seen = true, last = 0, running = false;
  const START = 0.18, FRAME = 1000 / 24, began = performance.now();
  function draw(now) {
    running = false;
    if (!seen || calm.matches) return;
    if (now - last >= FRAME) {
      last = now;
      // The phone crop is the same scene, 360 wide, with the car in the middle.
      const width = small.matches ? 360 : 672;
      if (canvas.width !== width) canvas.width = width;
      ctx.setTransform(1, 0, 0, 1, small.matches ? -221 : 0, 0);
      skyShot(START + (now - began) / 1000, ctx, {front: true, frontX: small.matches ? 320 : 141, city: 'guarulhos',
        minute: 1080, crime: 42, speed: 3, weather: 'clear', vehicle: {police: true}});
      if (!canvas.isConnected) picture.after(canvas);
    }
    go();
  }
  function go() { if (!running) { running = true; requestAnimationFrame(draw); } }
  // Nothing is drawn while the header is scrolled away or the tab is hidden (the browser stops the frames itself).
  if ('IntersectionObserver' in window)
    new IntersectionObserver(items => { seen = items[0].isIntersecting; if (seen) go(); }).observe(header);
  calm.addEventListener('change', () => { if (calm.matches) canvas.remove(); else go(); });
  go();
})();
