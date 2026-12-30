// Pan landing: the six patterns, drawn from the app's own equations.
(function () {
  document.documentElement.classList.add('js');
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  // Patterns from the app (src/utils/patterns.js), as [point at t, last t]. Sunflower is dots, one per whole t.
  var PI = Math.PI, PHI = (1 + Math.sqrt(5)) / 2;
  function polar(r) { return function (t) { return [r(t) * Math.cos(t), r(t) * Math.sin(t)]; }; }
  var PATTERNS = {
    butterfly: [polar(function (t) { return Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - PI) / 24), 5); }), 12 * PI],
    sunflower: [function (n) { var a = 2 * PI * n / (PHI * PHI), r = 0.2 * Math.sqrt(n); return [r * Math.cos(a), r * Math.sin(a)]; }, 300],
    spirograph: [function (t) { return [2 * Math.cos(t) + 2.5 * Math.cos(2 * t / 3), 2 * Math.sin(t) - 2.5 * Math.sin(2 * t / 3)]; }, 6 * PI],
    rose: [polar(function (t) { return 3 * Math.cos(4 * t); }), 2 * PI],
    heart: [function (t) { return [2 * Math.pow(Math.sin(t), 3), (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 8]; }, 2 * PI],
    harmonograph: [function (t) { var r = 3 * Math.exp(-0.04 * t); return [r * Math.sin(2 * t), r * Math.sin(3 * t + 1)]; }, 20 * PI]
  };
  // Unlike plot, the shape keeps its proportions: centred and scaled to fit the 3 by 2 box.
  function pattern(name) {
    var f = PATTERNS[name][0], end = PATTERNS[name][1], dots = name === 'sunflower', pts = [], i;
    if (dots) for (i = 1; i <= end; i++) pts.push(f(i));
    else for (i = 0; i <= 1500; i++) pts.push(f(end * i / 1500));
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var k = Math.min(2.5 / (x1 - x0), 1.7 / (y1 - y0));
    var d = pts.map(function (p, i) {
      return (dots || !i ? 'M' : 'L') + ((p[0] - (x0 + x1) / 2) * k).toFixed(3) + ' ' + (((y0 + y1) / 2 - p[1]) * k).toFixed(3) + (dots ? 'h.001' : '');
    }).join('');
    var svg = el('svg', { viewBox: '-1.5 -1 3 2', 'aria-hidden': 'true' });
    svg.appendChild(el('path', { d: d, fill: 'none', stroke: 'currentColor', 'stroke-width': dots ? 4 : 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }));
    return svg;
  }
  document.querySelectorAll('[data-pattern]').forEach(function (box) { box.appendChild(pattern(box.dataset.pattern)); });

  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (n) { io.observe(n); });
  } else document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in-view'); });
})();
