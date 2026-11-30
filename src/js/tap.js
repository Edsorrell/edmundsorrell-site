// Tap a looping hero to play the full film with sound; tap a YouTube poster to load the film.
document.querySelectorAll('.tap').forEach(function (el) {
  function go() {
    if (el.classList.contains('on')) return;
    el.classList.add('on'); el.removeAttribute('role'); el.removeAttribute('tabindex');
    if (el.dataset.yt) {
      var id = el.dataset.yt, f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = el.getAttribute('aria-label') || 'Film';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      el.innerHTML = ''; el.appendChild(f); return;
    }
    var v = el.querySelector('video');
    v.loop = false; v.muted = false; v.controls = true;
    if (el.dataset.fullPoster) v.poster = el.dataset.fullPoster;
    v.src = el.dataset.full; v.currentTime = 0;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  el.addEventListener('click', go);
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});
