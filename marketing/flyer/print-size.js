// Sets the page size from data-w/data-h (inches). Add ?bleed to the URL for a
// print-shop version with 0.125in bleed on every side (background extends,
// content stays inside the trim-safe area).
(function () {
  var tag = document.currentScript;
  var b = new URLSearchParams(location.search).has('bleed') ? 0.125 : 0;
  var W = parseFloat(tag.dataset.w) + 2 * b, H = parseFloat(tag.dataset.h) + 2 * b;
  document.documentElement.style.setProperty('--bleed', b + 'in');
  var s = document.createElement('style');
  s.textContent = '@page{size:' + W + 'in ' + H + 'in;margin:0}html,body{width:' + W + 'in;height:' + H + 'in}';
  document.head.appendChild(s);
})();
