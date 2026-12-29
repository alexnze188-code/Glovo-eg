// GLOVO EG - Funciones principales

document.addEventListener("DOMContentLoaded", () => {

  console.log("¡GLOVO EG está funcionando!");

  // Navegación entre secciones
  function abrirSeccion(seccion) {
    const paginas = document.querySelectorAll(".seccion");

    paginas.forEach(pagina => {
      pagina.style.display = "none";
    });

    const destino = document.getElementById(seccion);

    if (destino) {
      destino.style.display = "block";
    }
  }

  // Búsqueda de productos y servicios
  function buscarContenido() {
    const buscador = document.getElementById("buscador");

    if (!buscador) return;

    const texto = buscador.value.toLowerCase();
    const elementos = document.querySelectorAll(".producto, .restaurante");

    elementos.forEach(elemento => {
      elemento.style.display =
        elemento.textContent.toLowerCase().includes(texto)
          ? "block"
          : "none";
    });
  }

  // Función de bienvenida
  console.log("Bienvenido a GLOVO EG");
});