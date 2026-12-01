(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // panels and rows fade up once
  var items = document.querySelectorAll('[data-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el, i) { el.style.setProperty('--i', i % 3); io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // the years figure counts up once
  document.querySelectorAll('[data-count]').forEach(function (el) {
    if (reduce) return;
    var end = parseFloat(el.dataset.count), t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1100, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 900);
  });

  // marquee pause control
  var pause = document.getElementById('pause'), track = document.getElementById('track');
  if (pause && track) pause.addEventListener('click', function () {
    var on = pause.getAttribute('aria-pressed') !== 'true';
    pause.setAttribute('aria-pressed', String(on));
    pause.textContent = on ? 'Play' : 'Pause';
    track.dataset.paused = String(on);
  });

  // the portrait: the frame tilts toward the pointer, the scan line spans the photo
  var scan = document.querySelector('.scan'), frame = document.querySelector('.frame'), photo = document.querySelector('.photo');
  if (!scan || !frame || !photo) return;
  function sweepH() { photo.style.setProperty('--sweep-h', photo.clientHeight + 'px'); }
  sweepH(); window.addEventListener('resize', sweepH);
  if (reduce || !window.matchMedia('(hover: hover)').matches) return;
  scan.addEventListener('pointermove', function (e) {
    var b = scan.getBoundingClientRect();
    var x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    frame.style.transform = 'rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg)';
  });
  scan.addEventListener('pointerleave', function () { frame.style.transform = ''; });
})();
