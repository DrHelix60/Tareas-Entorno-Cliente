/*
  Tarea 8 · DWEC · Rafael Santiago De La Torre Jiménez
  Formulario de inscripción.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Tienes que aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  const v = campo.validity;

  if (v.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id] || "Este campo es obligatorio.";
  }
  if (v.typeMismatch) {
    return "Escribe un correo electrónico válido.";
  }
  if (v.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (v.patternMismatch || v.rangeUnderflow || v.rangeOverflow) {
    return campo.title;
  }
  if (v.customError) {
    return campo.validationMessage;
  }

  return campo.validationMessage;
}


// ============================================================
// Ejercicio 5 · Comprobar que los dos correos coinciden
// ============================================================

function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    mostrarError(email2, mensajeDe(email2));
  } else {
    email2.setCustomValidity("");
    if (email2.checkValidity()) {
      quitarError(email2);
    }
  }
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Validando el formulario antes de enviar...");

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    console.log("Hay errores en el formulario. Foco en:", primerError.id || primerError.name);
    primerError.focus();
    return;
  }

  console.log("Formulario correcto. Enviando por GET...");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// Contador de caracteres de la textarea en directo
comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
});

// Valor del control range en su <output>
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
});

// Comprobar los dos correos al escribir en cualquiera de ellos
email.addEventListener("input", () => {
  comprobarCorreos();
});

email2.addEventListener("input", () => {
  comprobarCorreos();
});

// Quitar el error de cualquier campo en cuanto pasa a ser válido
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Al pulsar Borrar (reset), limpiar errores y restaurar contador y nivel
form.addEventListener("reset", () => {
  console.log("Formulario reiniciado con reset");
  email2.setCustomValidity("");
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    quitarError(campo);
  });
  contador.textContent = "0";
  valorNivel.textContent = "5";
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// TODO: con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».
