// Menú móvil: abre y cierra la navegación
const botonMenu = document.querySelector(".menu-toggle");
const listaNav = document.querySelector(".nav-list");

if (botonMenu && listaNav) {
  botonMenu.addEventListener("click", () => {
    const abierto = listaNav.classList.toggle("open");
    botonMenu.setAttribute("aria-expanded", abierto);
    botonMenu.textContent = abierto ? "✕" : "☰";
  });
}