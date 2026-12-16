// Email ofuscado: la dirección no aparece completa en el HTML (menos spam).
// Se monta al cargar; sin JS, el texto de la página explica cómo escribirla.
(function () {
  var link = document.getElementById("email-link");
  if (!link) return;
  var address = link.dataset.user + link.dataset.domain + "@" + link.dataset.host;
  link.href = "mailto:" + address;
})();
