// Mobile navigation toggle, and About biography scroll-box cues.
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Escape closes the open mobile menu and returns focus to the Menu button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  function pageZoom() {
    var ratios = [];
    if (window.outerWidth && window.innerWidth) {
      ratios.push(window.outerWidth / window.innerWidth);
    }
    if (window.visualViewport && window.visualViewport.scale) {
      ratios.push(window.visualViewport.scale);
    }
    return ratios.length ? Math.max.apply(null, ratios) : 1;
  }
  function biosShouldExpand() {
    return window.innerWidth < 600 || pageZoom() >= 3.5;
  }

  var bios = document.querySelectorAll('.bio-scroll');
  function syncBioLayout() {
    var expand = biosShouldExpand();
    document.documentElement.classList.toggle('bio-reflow', expand);
    bios.forEach(function (el) {
      var frame = el.closest('.bio-frame');
      if (!frame) return;
      if (expand) {
        el.removeAttribute('tabindex');
        frame.classList.add('is-at-end', 'is-short');
        return;
      }
      el.setAttribute('tabindex', '0');
      var overflows = el.scrollHeight > el.clientHeight + 1;
      var atEnd = !overflows || (el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
      frame.classList.toggle('is-at-end', atEnd);
      frame.classList.toggle('is-short', !overflows);
    });
  }
  bios.forEach(function (el) {
    el.addEventListener('scroll', syncBioLayout, { passive: true });
  });
  window.addEventListener('resize', syncBioLayout);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncBioLayout);
  }
  syncBioLayout();
});
