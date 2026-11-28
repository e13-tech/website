(function () {
  var btn = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  var header = document.querySelector('.site-header');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      header.classList.toggle('nav-open', !open);
    });
  }
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
