// ✅ Contador de visitas con localStorage
function contadorVisitas() {
  // Obtener visitas guardadas
  let visitas = localStorage.getItem("visitas");

  // Si no existe, inicializar en 0
  if (!visitas) {
    visitas = 0;
  }

  // Convertir a número y sumar 1
  visitas = parseInt(visitas) + 1;

  // Guardar nuevamente en localStorage
  localStorage.setItem("visitas", visitas);

  // Mostrar en el elemento HTML
  const contenedor = document.getElementById("contador-visitas");
  if (contenedor) {
    contenedor.textContent = `Visitas: ${visitas}`;
  }
}

// ✅ Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", contadorVisitas);