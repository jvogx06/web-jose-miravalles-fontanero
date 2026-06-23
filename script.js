/* =========================================================================
   José Antonio Miravalles — Fontanería en Villaviciosa
   JavaScript (vanilla, sin dependencias)
   -------------------------------------------------------------------------
   Contenido:
   1. Datos de contacto centralizados (edita aquí el teléfono/WhatsApp)
   2. Menú hamburguesa (móvil)
   3. Animaciones de aparición al hacer scroll (reveal)
   4. Asistente "¿Qué necesitas?"
   5. Formulario de presupuesto (validación + envío)
   6. Año automático en el footer
   ========================================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     1. DATOS DE CONTACTO (EDITAR AQUÍ SI CAMBIAN)
     - TELEFONO: formato internacional para enlaces tel:
     - WHATSAPP: número internacional sin signos (34 + número)
     ----------------------------------------------------------------------- */
  var TELEFONO = "+34985890579";
  var WHATSAPP = "34985890579"; // EDITAR: confirmar número de WhatsApp real

  /* Construye un enlace de WhatsApp con un mensaje predefinido */
  function enlaceWhatsApp(mensaje) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);
  }

  /* -----------------------------------------------------------------------
     2. MENÚ HAMBURGUESA (MÓVIL)
     ----------------------------------------------------------------------- */
  var btnMenu = document.getElementById("btnMenu");
  var nav = document.getElementById("navPrincipal");

  function cerrarMenu() {
    nav.classList.remove("abierto");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.setAttribute("aria-label", "Abrir menú de navegación");
  }

  if (btnMenu && nav) {
    btnMenu.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
      btnMenu.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    });

    /* Cerrar el menú al pulsar un enlace o el teléfono */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) cerrarMenu();
    });

    /* Cerrar con la tecla Escape */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("abierto")) {
        cerrarMenu();
        btnMenu.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. ANIMACIONES "REVEAL" AL HACER SCROLL
     Respeta prefers-reduced-motion: si el usuario lo prefiere, se muestra
     todo directamente sin animación.
     ----------------------------------------------------------------------- */
  var elementosReveal = document.querySelectorAll(".reveal");
  var prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefiereMenosMovimiento || !("IntersectionObserver" in window)) {
    elementosReveal.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observador = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          obs.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elementosReveal.forEach(function (el) { observador.observe(el); });
  }

  /* -----------------------------------------------------------------------
     4. ASISTENTE "¿QUÉ NECESITAS?"
     Cada problema muestra un mensaje orientativo y prepara los botones
     de llamar y de WhatsApp con el texto ya redactado.
     ----------------------------------------------------------------------- */
  var PROBLEMAS = {
    fuga: {
      titulo: "Tienes una fuga de agua",
      texto: "Si puedes, cierra la llave de paso general para evitar daños mientras tanto. Cuéntame dónde ves el agua (techo, pared, debajo del fregadero…) y voy a localizarla y repararla.",
      mensaje: "Hola, tengo una FUGA de agua y necesito un fontanero en Villaviciosa. ¿Puede ayudarme?"
    },
    atasco: {
      titulo: "Algo está atascado",
      texto: "Evita usar productos químicos agresivos: pueden dañar la tubería. Dime qué desagüe falla (fregadero, lavabo, inodoro, bajante…) y me encargo del desatasco.",
      mensaje: "Hola, tengo un ATASCO en una cañería y necesito un fontanero en Villaviciosa. ¿Puede ayudarme?"
    },
    electrodomestico: {
      titulo: "Instalar un electrodoméstico",
      texto: "Para lavadora o lavavajillas necesito saber si ya tienes toma de agua y desagüe cerca. Lo dejo conectado y comprobado para que funcione sin fugas.",
      mensaje: "Hola, necesito INSTALAR un electrodoméstico (lavadora/lavavajillas) en Villaviciosa. ¿Puede ayudarme?"
    },
    otro: {
      titulo: "Otra cosa",
      texto: "Cambio de tuberías, grifos, calentadores, una reforma o una instalación nueva… cuéntame qué necesitas y te oriento. Lo más rápido es llamar o escribirme por WhatsApp.",
      mensaje: "Hola, necesito un fontanero en Villaviciosa para una reparación/instalación. ¿Puede ayudarme?"
    }
  };

  var opciones = document.querySelectorAll(".opcion");
  var asistTitulo = document.getElementById("asistenteTitulo");
  var asistTexto = document.getElementById("asistenteTexto");
  var asistAcciones = document.getElementById("asistenteAcciones");
  var asistWhatsapp = document.getElementById("asistenteWhatsapp");

  opciones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      var clave = boton.getAttribute("data-problema");
      var datos = PROBLEMAS[clave];
      if (!datos) return;

      /* Marcar la opción activa (aria-pressed) */
      opciones.forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
      boton.setAttribute("aria-pressed", "true");

      /* Rellenar el resultado */
      asistTitulo.textContent = datos.titulo;
      asistTexto.textContent = datos.texto;
      asistWhatsapp.setAttribute("href", enlaceWhatsApp(datos.mensaje));
      asistAcciones.hidden = false;
    });
  });

  /* -----------------------------------------------------------------------
     5. FORMULARIO DE PRESUPUESTO
     - Valida los campos en JS.
     - Si hay endpoint de Formspree (data-formspree con una URL válida),
       lo envía por ahí (recibirás un email).
     - Si no, abre WhatsApp con el mensaje redactado (funciona sin backend).
     ----------------------------------------------------------------------- */
  var form = document.getElementById("formPresupuesto");
  var aviso = document.getElementById("formAviso");
  var btnEnviar = document.getElementById("btnEnviar");

  /* Comprueba un campo y marca/limpia el error visual */
  function validarCampo(campo) {
    var contenedor = campo.closest(".campo");
    var valido = true;
    var valor = (campo.value || "").trim();

    if (campo.id === "telefono") {
      /* Acepta 9 dígitos, con espacios o prefijo +34 opcional */
      var soloDigitos = valor.replace(/[\s+\-().]/g, "");
      valido = /^(0034|34)?\d{9}$/.test(soloDigitos);
    } else {
      valido = valor !== "";
    }

    if (contenedor) contenedor.classList.toggle("campo--error", !valido);
    return valido;
  }

  if (form) {
    var campos = form.querySelectorAll("input, select, textarea");

    /* Limpia el error en cuanto el usuario corrige el campo */
    campos.forEach(function (campo) {
      campo.addEventListener("input", function () {
        var contenedor = campo.closest(".campo");
        if (contenedor && contenedor.classList.contains("campo--error")) {
          validarCampo(campo);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      /* Validar todos los campos */
      var todoOk = true;
      var primerError = null;
      campos.forEach(function (campo) {
        if (!validarCampo(campo)) {
          todoOk = false;
          if (!primerError) primerError = campo;
        }
      });

      if (!todoOk) {
        aviso.className = "aviso aviso--info";
        aviso.textContent = "Revisa los campos marcados, por favor.";
        if (primerError) primerError.focus();
        return;
      }

      /* Recoger datos */
      var nombre = form.nombre.value.trim();
      var telefono = form.telefono.value.trim();
      var tipo = form.tipo.value;
      var descripcion = form.descripcion.value.trim();

      var endpoint = (form.getAttribute("data-formspree") || "").trim();
      var endpointValido = /^https?:\/\/.+/i.test(endpoint); // ignora el comentario EDITAR

      if (endpointValido) {
        /* --- ENVÍO POR FORMSPREE --- */
        enviarFormspree(endpoint, {
          nombre: nombre,
          telefono: telefono,
          tipo: tipo,
          descripcion: descripcion,
          _subject: "Nueva solicitud de presupuesto — web fontanería"
        });
      } else {
        /* --- FALLBACK SIN BACKEND: abrir WhatsApp --- */
        var mensaje =
          "Hola, soy " + nombre + ". Pido presupuesto de fontanería.\n" +
          "• Tipo de avería: " + tipo + "\n" +
          "• Teléfono: " + telefono + "\n" +
          "• Descripción: " + descripcion;

        aviso.className = "aviso aviso--ok";
        aviso.textContent = "Abriendo WhatsApp con tu solicitud lista para enviar…";
        window.open(enlaceWhatsApp(mensaje), "_blank", "noopener");
      }
    });
  }

  /* Envío asíncrono a Formspree con fetch */
  function enviarFormspree(endpoint, datos) {
    btnEnviar.disabled = true;
    aviso.className = "aviso aviso--info";
    aviso.textContent = "Enviando tu solicitud…";

    fetch(endpoint, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: (function () {
        var fd = new FormData();
        Object.keys(datos).forEach(function (k) { fd.append(k, datos[k]); });
        return fd;
      })()
    })
      .then(function (resp) {
        if (resp.ok) {
          aviso.className = "aviso aviso--ok";
          aviso.textContent = "¡Gracias! He recibido tu solicitud. Te contacto lo antes posible.";
          form.reset();
        } else {
          throw new Error("Respuesta no OK");
        }
      })
      .catch(function () {
        /* Si Formspree falla, ofrecemos WhatsApp como alternativa */
        aviso.className = "aviso aviso--info";
        aviso.innerHTML = "No se pudo enviar automáticamente. " +
          'Escríbeme por <a href="' + enlaceWhatsApp("Hola, quiero pedir un presupuesto de fontanería.") +
          '" target="_blank" rel="noopener">WhatsApp</a> o llama al ' +
          '<a href="tel:' + TELEFONO + '">985 89 05 79</a>.';
      })
      .finally(function () {
        btnEnviar.disabled = false;
      });
  }

  /* -----------------------------------------------------------------------
     6. AÑO AUTOMÁTICO EN EL FOOTER
     ----------------------------------------------------------------------- */
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

})();
