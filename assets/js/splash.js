// Splash: se muestra una vez por sesión y siempre que se llega desde el logo
// (enlace a la home con ?intro). Se salta con clic o tecla y no aparece si la
// persona prefiere movimiento reducido.
// Se carga sin defer, justo después de #splash, para que la home no asome antes.
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;
  var fromLogo = new URLSearchParams(location.search).has("intro");
  // Limpia la URL para que recargar o volver atrás no repita la animación.
  if (fromLogo) {
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
  }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = false;
  try { seen = sessionStorage.getItem("meri-splash") === "1"; } catch (e) {}
  if (reduce || (seen && !fromLogo)) return;

  splash.hidden = false;
  document.body.style.overflow = "hidden";

  function hide() {
    if (splash.classList.contains("is-hidden")) return;
    splash.classList.add("is-hidden");
    document.body.style.overflow = "";
    try { sessionStorage.setItem("meri-splash", "1"); } catch (e) {}
    setTimeout(function () { splash.hidden = true; }, 700);
    document.removeEventListener("keydown", hide);
  }

  splash.addEventListener("click", hide);
  document.addEventListener("keydown", hide);
  setTimeout(hide, 3000);
})();
