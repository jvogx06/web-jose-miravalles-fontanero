# Web de José Antonio Miravalles · Fontanería en Villaviciosa

Página web profesional, rápida y 100 % estática (HTML, CSS y JavaScript puro,
sin frameworks ni compilación). Se puede subir tal cual a cualquier hosting
estático: **Netlify, Cloudflare Pages, Hostalia**, etc.

El objetivo de la web es claro: que el visitante **llame por teléfono o pida
presupuesto**.

---

## 📁 Archivos del proyecto

| Archivo        | Para qué sirve                                            |
|----------------|-----------------------------------------------------------|
| `index.html`   | Estructura y todos los textos de la página.               |
| `styles.css`   | Diseño, colores y responsive. Colores en `:root` (arriba).|
| `script.js`    | Menú móvil, asistente, validación del formulario, etc.    |
| `favicon.svg`  | Icono que aparece en la pestaña del navegador.            |
| `README.md`    | Este archivo de instrucciones.                            |

> No hace falta instalar nada. Para verla en local, basta con abrir
> `index.html` en el navegador (doble clic).

---

## ✏️ Cómo cambiar los textos

Todos los textos están en **`index.html`**. Ábrelo con un editor de texto
(por ejemplo, el Bloc de notas, o mejor aún [VS Code](https://code.visualstudio.com/))
y edita lo que veas entre las etiquetas. No toques las etiquetas `<...>`,
solo el texto que hay entre ellas.

### Teléfono y WhatsApp
- El teléfono aparece en varios sitios como enlace `tel:+34985890579`.
  Si cambia, busca y reemplaza `+34985890579` y `985 89 05 79`.
- El número de WhatsApp y el de teléfono también están centralizados al
  principio de **`script.js`**, en las variables `TELEFONO` y `WHATSAPP`.

---

## 🔧 Huecos pendientes de completar (busca `EDITAR`)

A lo largo del código hay comentarios marcados como `<!-- EDITAR: ... -->`
(en HTML) o `// EDITAR` (en JS). Son los datos reales que faltan por añadir:

- [ ] **Horario real** de atención (en la sección Contacto y en el footer).
- [ ] **Email** del negocio (si lo tiene).
- [ ] **Fotos reales** de trabajos o del taller (hero y sección "Por qué yo").
- [ ] **Reseñas reales y verificadas** (sección Opiniones). ⚠️ No inventar reseñas.
- [ ] **Confirmar el WhatsApp** y su número.
- [ ] **Zonas exactas** que cubre (lista en "Zona de actuación").
- [ ] **Enlace a tu ficha de Google** para que dejen reseñas.
- [ ] **Redes sociales** (si las tiene), en el footer.
- [ ] **Aviso Legal y Política de Privacidad** (obligatorio por el RGPD en España).
- [ ] **Dominio real** en las etiquetas SEO (`canonical`, Open Graph, JSON-LD).

> Para encontrarlos rápido: abre el archivo y busca (Ctrl+F) la palabra
> `EDITAR`.

---

## 📨 Cómo activar el formulario con Formspree (recibir avisos por email)

Por defecto, el formulario **ya funciona**: al enviarlo abre WhatsApp con el
mensaje redactado a partir de los datos. Esto funciona sin servidor.

Si además quieres **recibir las solicitudes por email**, activa Formspree
(plan gratuito suficiente para empezar):

1. Entra en **https://formspree.io** y crea una cuenta gratis.
2. Crea un nuevo formulario ("New form") y pon el email donde quieres recibir
   las solicitudes.
3. Formspree te dará un **endpoint** parecido a:
   `https://formspree.io/f/abcdwxyz`
4. Abre `index.html`, busca `data-formspree` (en la etiqueta `<form ...>`) y
   pega ahí tu endpoint:

   ```html
   <form ... data-formspree="https://formspree.io/f/abcdwxyz">
   ```

5. Guarda, sube los archivos y prueba a enviar el formulario una vez. La
   primera vez Formspree te pedirá confirmar tu email.

> Si el endpoint está vacío o no es una URL válida, el formulario seguirá
> funcionando con WhatsApp automáticamente. No hay que tocar nada más.

---

## 🚀 Cómo subir la web a internet

### Opción A — Netlify (la más sencilla, gratis)

1. Entra en **https://app.netlify.com** y regístrate.
2. Pulsa **"Add new site" → "Deploy manually"**.
3. **Arrastra la carpeta** del proyecto (la que contiene `index.html`) a la
   zona indicada.
4. En segundos tendrás una URL pública. Puedes conectar tu dominio propio
   desde **"Domain settings"**.

### Opción B — Cloudflare Pages (gratis)

1. Entra en **https://pages.cloudflare.com** e inicia sesión.
2. **"Create a project" → "Direct Upload"**.
3. Sube los archivos del proyecto.
4. Publica. Tendrás una URL `*.pages.dev` y podrás añadir tu dominio.

> Si usas un hosting tradicional tipo **Hostalia**, sube los archivos por FTP
> a la carpeta pública (normalmente `public_html` o `www`). El archivo
> principal debe llamarse `index.html`.

### Recuerda al publicar
- Actualiza el **dominio real** en las etiquetas SEO de `index.html`
  (`<link rel="canonical">`, `og:url`, y la `url` del bloque JSON-LD).
- Da de alta o reclama tu **ficha de Google Business Profile** para aparecer
  en Google Maps: es lo que más ayuda al posicionamiento local.

---

## 🎨 Cambiar los colores

En `styles.css`, al principio, está el bloque `:root` con todos los colores
en formato hex. Cambia ahí los valores y se actualiza toda la web:

```css
--azul-profundo: #0B2A45;  /* azul oscuro de cabecera y textos */
--azul-agua:     #1B7FA8;  /* color principal de marca */
--aqua-claro:    #2FA8C9;  /* detalles fríos */
--cobre:         #E0712F;  /* botones de acción (llamar/enviar) */
--cobre-oscuro:  #C45E22;  /* hover de esos botones */
--neutro-claro:  #F4F7F9;  /* fondos suaves */
```

---

## ✅ Qué incluye la web

- Cabecera fija con menú y teléfono siempre visible (menú hamburguesa en móvil).
- Hero con titular honesto y botones de "Llamar" y "Pedir presupuesto".
- Servicios reales con iconos.
- Sección de confianza ("Por qué elegirme").
- Asistente interactivo "¿Qué necesitas?".
- Formulario de presupuesto con validación (WhatsApp o Formspree).
- Botón flotante de WhatsApp y barra de llamada fija en móvil.
- Mapa de Google embebido y zonas cubiertas.
- Sección de reseñas (preparada, sin opiniones inventadas).
- Footer con datos completos y enlaces legales (a completar).
- SEO local: `title`, `meta description`, Open Graph, Twitter Card y datos
  estructurados Schema.org (`Plumber`/`LocalBusiness`).
- Accesibilidad: contraste, foco visible, etiquetas ARIA y respeto a
  `prefers-reduced-motion`.

---

*Web preparada para José Antonio Miravalles Villar — Fontanería · Villaviciosa (Asturias).*
