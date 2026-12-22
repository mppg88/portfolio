// Splash: se muestra una vez por sesión, se salta con clic o tecla
// y no aparece si la persona prefiere movimiento reducido.
// Se carga sin defer, justo después de #splash, para que la home no asome antes.
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = false;
  try { seen = sessionStorage.getItem("meri-splash") === "1"; } catch (e) {}
  if (reduce || seen) return;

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
