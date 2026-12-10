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

  // Videos: si el archivo aún no existe, mostrar aviso
  document.querySelectorAll('[data-video]').forEach(function (box) {
    var src = box.querySelector('source');
    var video = box.querySelector('video');
    if (!src || !video) return;
    var fail = function () { box.classList.add('nofile'); video.removeAttribute('controls'); };
    src.addEventListener('error', fail);
    video.addEventListener('error', fail);
  });
})();
