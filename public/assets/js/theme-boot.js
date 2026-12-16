/* Synteq theme boot - runs before the stylesheet paints (no flash of the wrong theme). */
(function () {
  try {
    var s = localStorage.getItem('sq-theme');
    var t = s || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    var r = document.documentElement;
    r.setAttribute('data-theme', t);
    r.className = (r.className.replace(/\btheme-\S+/g, '') + ' theme-' + t).trim();
  } catch (e) {}
})();
