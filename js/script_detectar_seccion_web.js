document.addEventListener("DOMContentLoaded", () => {
  // Detecta la URL actual
  const currentLocation = window.location.pathname.split("/").pop();

  // Selecciona todos los enlaces de la navbar
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link");

  navLinks.forEach(link => {
    const linkLocation = link.getAttribute("href");

    // Si coincide con la URL actual, aplica la clase 'active'
    if (linkLocation === currentLocation) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
