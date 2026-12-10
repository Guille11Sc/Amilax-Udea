// AmilaX · interacciones mínimas
(function () {
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Cerrar el menú móvil al elegir una opción
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { document.getElementById('menu').classList.remove('open'); });
  });

  // Simulador ilustrativo (supuesto hipotético: inhibición hasta un tope del 40 %)
  var m = document.getElementById('sim-m'), d = document.getElementById('sim-d');
  if (m && d) {
    var upd = function () {
      var g = +m.value, dose = +d.value, p = Math.min(0.4, dose / 1500 * 0.4), b = g * p;
      document.getElementById('sim-dv').textContent = dose;
      document.getElementById('sim-o1').textContent = b.toFixed(1).replace('.', ',');
      document.getElementById('sim-o2').textContent = Math.round(b * 4);
      document.getElementById('sim-o3').textContent = Math.round(p * 100) + ' %';
      document.getElementById('sim-b1').style.width = (100 - p * 100) + '%';
      document.getElementById('sim-b2').style.width = (p * 100) + '%';
    };
    m.addEventListener('change', upd);
    d.addEventListener('input', upd);
    upd();
  }
})();
