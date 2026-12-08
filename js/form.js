// Validación del formulario de contacto
const formulario = document.getElementById("form-contacto");

if (formulario) {
  const campos = {
    nombre: {
      validar: (v) => {
        if (v.trim() === "") return "Escribe tu nombre completo.";
        if (v.trim().length < 3) return "El nombre debe tener al menos 3 caracteres.";
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s'.-]+$/.test(v)) return "El nombre solo puede tener letras.";
        return "";
      }
    },
    email: {
      validar: (v) => {
        if (v.trim() === "") return "Escribe tu correo electrónico.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Escribe un correo válido, por ejemplo: nombre@correo.com";
        return "";
      }
    },
    telefono: {
      validar: (v) => {
        if (v.trim() === "") return "Escribe tu número de teléfono.";
        if (!/^[0-9]{10}$/.test(v)) return "El teléfono debe tener 10 dígitos, sin guiones ni espacios.";
        return "";
      }
    },
    asunto: {
      validar: (v) => (v === "" ? "Selecciona un asunto." : "")
    },
    mensaje: {
      validar: (v) => {
        if (v.trim() === "") return "Escribe tu mensaje.";
        if (v.trim().length < 10) return "El mensaje debe tener al menos 10 caracteres.";
        return "";
      }
    }
  };

  // Valida un campo y muestra u oculta su error
  function validarCampo(id) {
    const input = document.getElementById(id);
    const spanError = document.getElementById("error-" + id);
    const mensaje = campos[id].validar(input.value);

    spanError.textContent = mensaje;
    input.classList.toggle("invalido", mensaje !== "");
    input.setAttribute("aria-invalid", mensaje !== "");
    return mensaje === "";
  }

  // Validación en vivo: al salir del campo y mientras corriges
  Object.keys(campos).forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validarCampo(id));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalido")) validarCampo(id);
    });
  });

  // Al enviar
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const exito = document.getElementById("form-exito");
    exito.textContent = "";

    let todoValido = true;
    let primerError = null;

    Object.keys(campos).forEach((id) => {
      const valido = validarCampo(id);
      if (!valido && todoValido) {
        primerError = document.getElementById(id);
      }
      todoValido = todoValido && valido;
    });

    if (!todoValido) {
      primerError.focus();
      return;
    }

    exito.textContent = "¡Gracias! Tu mensaje fue enviado correctamente.";
    formulario.reset();
  });
}