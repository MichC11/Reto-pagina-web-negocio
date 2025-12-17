let carrito = [];

function actualizarContador() {
  const contador = document.getElementById("carrito-contador");
  if (contador) {
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contador.textContent = totalItems;
  }
}

/*Cargar carrito desde localStorage al inicio*/
function cargarCarrito() {
  const data = localStorage.getItem("carrito");
  if (data) carrito = JSON.parse(data);
}

//Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// ✅ Agregar producto al carrito
function agregarAlCarrito(id, nombre, precio) {
  const producto = carrito.find(item => item.id === id);
  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ id, nombre, precio, cantidad: 1 });
  }
  guardarCarrito();
  renderCarrito();
  actualizarContador();
}

// ✅ Eliminar producto del carrito
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  guardarCarrito();
  renderCarrito();
  actualizarContador();
}

// ✅ Vaciar carrito completo
function vaciarCarrito() {
  carrito = []; // limpiar array
  localStorage.removeItem("carrito"); // eliminar del localStorage
  renderCarrito(); // actualizar vista
  actualizarContador();
}

// ✅ Renderizar carrito en carrito.html
function renderCarrito() {
  const contenedor = document.getElementById("carrito-contenedor");
  if (!contenedor) return; // Solo si existe en carrito.html

  contenedor.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    total += item.precio * item.cantidad;
    const div = document.createElement("div");
    div.classList.add("carrito-item", "d-flex", "justify-content-between", "align-items-center", "mb-2");
    div.innerHTML = `
      <span>${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad} COP</span>
      <button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito('${item.id}')">Eliminar</button>
    `;
    contenedor.appendChild(div);
    actualizarContador();
  });

  // Mostrar total acumulado
  const totalDiv = document.createElement("div");
  totalDiv.classList.add("fw-bold", "mt-3");
  totalDiv.textContent = `Total: $${total} COP`;
  contenedor.appendChild(totalDiv);
}

// ✅ Inicializar eventos
document.addEventListener("DOMContentLoaded", () => {
  cargarCarrito();
  renderCarrito();
  actualizarContador();

  // Capturar todos los botones "Agregar al carrito"
  document.querySelectorAll(".agregar-carrito").forEach(boton => {
    boton.addEventListener("click", () => {
      const id = boton.dataset.id;
      const nombre = boton.dataset.nombre;
      const precio = parseInt(boton.dataset.precio);
      agregarAlCarrito(id, nombre, precio);
      alert(`${nombre} agregado al carrito 🛒`);
    });
  });

  // Capturar botón "Vaciar carrito"
  const btnVaciar = document.querySelector(".btn_vaciar");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
      vaciarCarrito();
      alert("Carrito vaciado 🗑️");
    });
  }
});