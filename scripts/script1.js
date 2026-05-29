const input = document.getElementById("inputMensaje");
const boton = document.getElementById("botonEnviar");
const cuerpo = document.getElementById("cuerpoChat");

const servicios = {
  "001": {
    id: "001",
    nombre: "Protección Básica",
    descripcion: "Detecta llamadas sospechosas y spam telefónico.",
    plan: "Gratis",
    beneficio: "Alertas automáticas",
  },

  "002": {
    id: "002",
    nombre: "SafeCall Premium",
    descripcion: "Incluye análisis avanzado con inteligencia artificial.",
    plan: "Premium",
    beneficio: "Protección en tiempo real",
  },

  "003": {
    id: "003",
    nombre: "Reportes Comunitarios",
    descripcion: "Los usuarios pueden reportar números fraudulentos.",
    plan: "Comunidad",
    beneficio: "Base de datos compartida",
  },
};

input.addEventListener("input", () => {
  const activo = input.value.trim() !== "";

  boton.disabled = !activo;

  boton.style.opacity = activo ? "1" : "0.6";

  boton.style.cursor = activo ? "pointer" : "not-allowed";
});

boton.addEventListener("click", enviarMensaje);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    enviarMensaje();
  }
});

function enviarMensaje() {
  const texto = input.value.trim();

  if (texto === "") return;

  agregarMensaje("usuario", texto);

  input.value = "";

  input.dispatchEvent(new Event("input"));

  setTimeout(() => {
    procesarRespuesta(texto);
  }, 500);
}

function agregarMensaje(tipo, contenidoHTML) {
  const mensaje = document.createElement("div");

  mensaje.className = "mensaje-" + tipo;

  mensaje.innerHTML = contenidoHTML;

  cuerpo.appendChild(mensaje);

  cuerpo.scrollTop = cuerpo.scrollHeight;
}

function procesarRespuesta(texto) {
  const mensaje = texto.toLowerCase();

  if (mensaje === "/servicios") {
    let respuesta = "<strong>Servicios de SafeCall:</strong><br>";

    for (const id in servicios) {
      const s = servicios[id];

      respuesta += `
                <br>
                <strong>${s.nombre}</strong><br>
                Plan: ${s.plan}<br>
                Beneficio: ${s.beneficio}<br>
            `;
    }

    respuesta += `
            <br>
            <em>Puedes escribir el nombre o ID de un servicio para más información.</em>
        `;

    agregarMensaje("bot", respuesta);

    return;
  }

  let encontrado = null;

  for (const id in servicios) {
    const s = servicios[id];

    if (mensaje.includes(s.nombre.toLowerCase()) || mensaje.includes(s.id)) {
      encontrado = s;

      break;
    }
  }

  if (encontrado) {
    const s = encontrado;

    const respuesta = `
            <strong>${s.nombre}</strong><br>
            <strong>ID:</strong> ${s.id}<br>
            <strong>Descripción:</strong> ${s.descripcion}<br>
            <strong>Plan:</strong> ${s.plan}<br>
            <strong>Beneficio:</strong> ${s.beneficio}
        `;

    agregarMensaje("bot", respuesta);

    return;
  }

  agregarMensaje("bot", generarRespuesta(mensaje));
}

function generarRespuesta(mensaje) {
  if (mensaje.includes("hola") || mensaje.includes("buenas")) {
    return '¡Hola! Soy el asistente virtual de SafeCall. Puedes escribir "/servicios" para conocer nuestros servicios.';
  } else if (mensaje.includes("planes") || mensaje.includes("premium")) {
    return "SafeCall ofrece un plan gratuito y un plan Premium con mayor protección y análisis inteligente.";
  } else if (mensaje.includes("seguridad") || mensaje.includes("proteccion")) {
    return "SafeCall protege a los usuarios contra llamadas fraudulentas, spam y posibles estafas telefónicas.";
  } else if (mensaje.includes("fraude") || mensaje.includes("spam")) {
    return "Nuestro sistema analiza llamadas sospechosas usando reportes comunitarios e inteligencia artificial.";
  } else if (mensaje.includes("como funciona")) {
    return "SafeCall detecta números sospechosos automáticamente y te alerta antes de responder una llamada.";
  } else if (mensaje.includes("gracias")) {
    return "¡Con gusto! Estoy aquí para ayudarte.";
  } else {
    return 'Lo siento, aún estoy aprendiendo. Puedes escribir "/servicios" o preguntar sobre seguridad telefónica.';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const botonIniciar = document.getElementById("boton-iniciar");
  const seccionContacto = document.getElementById("seccion-contacto");

  if (botonIniciar && seccionContacto) {
    botonIniciar.addEventListener("click", () => {
      seccionContacto.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }
});
