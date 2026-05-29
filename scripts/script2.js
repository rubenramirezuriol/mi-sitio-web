const formulario = document.getElementById("contactForm");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();

  const correo = document.getElementById("correo").value.trim();

  const password = document.getElementById("password").value.trim();

  const telefono = document.getElementById("telefono").value.trim();

  const pais = document.getElementById("pais").value;

  const genero = document.getElementById("genero").value;

  const terminos = document.getElementById("terminos").checked;

  if (nombre === "") {
    alert("Por favor, ingrese su nombre.");

    return;
  }

  if (nombre.length < 3) {
    alert("El nombre debe tener al menos 3 caracteres.");

    return;
  }

  if (correo === "") {
    alert("Ingrese un correo electrónico.");

    return;
  }

  if (!correo.includes("@")) {
    alert("Ingrese un correo válido.");

    return;
  }

  if (password === "") {
    alert("Ingrese una contraseña.");

    return;
  }

  if (password.length < 6) {
    alert("La contraseña debe tener mínimo 6 caracteres.");

    return;
  }

  if (telefono === "") {
    alert("Ingrese su número telefónico.");

    return;
  }

  if (pais === "Selecciona tu país") {
    alert("Seleccione un país.");

    return;
  }

  if (!terminos) {
    alert("Debe aceptar los términos y condiciones.");

    return;
  }

  if (genero === "Selecciona una opción") {
    alert("Seleccione un género.");

    return;
  }

  alert("Registro realizado correctamente. Bienvenido a SafeCall.");

  console.log("Datos registrados:", {
    nombre: nombre,
    correo: correo,
    telefono: telefono,
    pais: pais,
    genero: genero,
  });

  formulario.reset();
});
