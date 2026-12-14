# MyGaraje

Web para llevar al día los mantenimientos de mis motos. Sirve para controlar los kilómetros, ver cuándo toca revisión y elegir si hacerla yo mismo viendo una guía o buscar un taller cercano.

## Puesta en marcha

1. Instala las dependencias dentro de la carpeta del proyecto:
   ```bash
   npm install
   ```
2. En una terminal, arranca el servidor falso (`json-server`):
   ```bash
   npm run api
   ```
3. En otra terminal (o usando Live Server en VS Code), abre `index.html`. La API queda escuchando en `http://localhost:3000`.

## Backlog

Priorizado de lo imprescindible a las mejoras futuras:

- [x] **[Alta]** Montar el menú de navegación enlazando todas las secciones (`index.html`, `anadir-moto.html`, `talleres.html`, `guia-tareas.html` y `login.html`).
- [x] **[Alta]** Generar el listado de motos y el bloque de alertas desde JavaScript (`db.json` a través de `js/almacen.js` con `fetch`), sin datos escritos a mano en el HTML.
- [x] **[Alta]** Abrir la vista de detalle de una moto al pulsarla, mostrando su ficha técnica y su historial de mantenimientos.
- [x] **[Media]** Convertir la navegación multipágina en una SPA sin recargar la página completa.
- [x] **[Media]** Implementar el formulario de añadir moto validando los campos y el tipo de seguimiento (estimado u OBD), reutilizado también para editar.
- [x] **[Media]** Listar talleres cercanos en `#/talleres` con filtro por zona y botón de cómo llegar.
- [x] **[Media]** Cargar la guía desde un fichero de texto (`ayuda.txt`) con `fetch` y `response.text()` dentro de la vista de guía.
- [x] **[Media]** Añadir filtros de búsqueda en el garaje (por texto, estado y ordenación resueltos en el servidor).
- [x] **[Baja]** Permitir añadir, editar y eliminar motos y mantenimientos guardando todo en el servidor.
- [x] **[Baja]** Implementar formularios validados de acceso, registro de usuarios (sin guardar ni pedir contraseña al editar) y contacto con persistencia en `json-server`, `sessionStorage` y cookies.

## Mapa de pantallas

- **Inicio / Garaje (`#vista-listado` en `index.html`, ruta `#/garaje`):** Menú superior SPA, título dinámico con el perfil activo, listado de tarjetas de motos (modelo, año, kilómetros y estado), botón para añadir moto y bloque inferior de alertas pendientes.
- **Detalle de moto (`#vista-detalle` en `index.html`, ruta `#/moto/:id`):** Ficha técnica completa de la moto seleccionada (imagen, matrícula, kilómetros actuales, aceite recomendado, tipo de seguimiento y estado) junto con su historial de mantenimientos y revisiones pendientes. Cuando hay sesión iniciada, permite editar/borrar la moto y añadir, editar, borrar o marcar como completado un mantenimiento.
- **Añadir / editar moto (`#vista-anadir` en `index.html`, rutas `#/anadir-moto` y `#/editar-moto/:id`):** Formulario validado para crear una moto o editar una existente (marca, modelo, año, matrícula, kilómetros, aceite, seguimiento y estado).
- **Mapa talleres (`#vista-talleres` en `index.html`, ruta `#/talleres`):** Listado de talleres cargado desde `json-server` con filtro por zona (en servidor) y enlace "Cómo llegar" a Google Maps.
- **Guía y tareas (`#vista-guia` en `index.html`, ruta `#/guia`):** Guía rápida cargada desde `ayuda.txt` con `fetch` y `response.text()`.
- **Acceso (`#vista-login`, `#vista-registro` y `#vista-usuarios` en `index.html`):** Inicio de sesión (nombre y correo, guardado en `sessionStorage`), formulario de registro/edición de usuario y listado de usuarios registrados.
- **Contacto (`#vista-contacto` y `#vista-mensajes` en `index.html`):** Formulario de contacto adaptado a MyGaraje con contador de caracteres y cookie de recuerdo, junto a la vista de mensajes enviados con opción de borrado.

## Hito 2

### Mapa de validación

#### Formulario de registro (`#form-registro`)

| Campo | Regla | Mensaje de error |
| :--- | :--- | :--- |
| Nombre de usuario (`#reg-nombre`) | Obligatorio (`required`), entre `minlength="3"` y `maxlength="30"` | `Este campo es obligatorio` / `Debe tener al menos 3 caracteres` / `No puede superar los 30 caracteres` |
| Correo electrónico (`#reg-correo`) | Obligatorio (`required`), formato email `/^[^@\s]+@[^@\s]+\.[^@\s]+$/` | `Este campo es obligatorio` / `Introduce un correo electrónico válido` |
| Contraseña (`#reg-password`) | Obligatorio (`required`), mínimo `8` caracteres, 1 mayúscula (`/[A-Z]/`) y 1 número (`/[0-9]/`) | `Este campo es obligatorio` / `La contraseña debe tener al menos 8 caracteres` / `Debe incluir al menos una letra mayúscula` / `Debe incluir al menos un número` |
| Repetir contraseña (`#reg-repetir`) | Obligatorio (`required`), debe coincidir con el campo contraseña | `Este campo es obligatorio` / `Las contraseñas no coinciden` |
| Fecha de nacimiento (`#reg-fecha`) | Obligatorio (`required`), entre `min="1920-01-01"` y `max="2026-11-25"`, no futura, edad mínima 16 años (carnet A1 / 125 cc) | `Este campo es obligatorio` / `La fecha no puede ser anterior a 1920-01-01` / `La fecha no puede ser posterior a 2026-11-25` / `La fecha de nacimiento no puede ser futura` / `Debes tener al menos 16 años` |
| Aceptar condiciones (`#reg-condiciones`) | Casilla obligatoria marcada (`required`) | `Debes aceptar las condiciones de uso` |

#### Formulario de contacto (`#form-contacto`)

| Campo | Regla | Mensaje de error |
| :--- | :--- | :--- |
| Nombre (`#con-nombre`) | Obligatorio (`required`), entre `minlength="2"` y `maxlength="50"` | `Este campo es obligatorio` / `Debe tener al menos 2 caracteres` / `No puede superar los 50 caracteres` |
| Correo electrónico (`#con-correo`) | Obligatorio (`required`), formato email `/^[^@\s]+@[^@\s]+\.[^@\s]+$/` | `Este campo es obligatorio` / `Introduce un correo electrónico válido` |
| Teléfono (`#con-telefono`) | Opcional; obligatorio si se marca *«Prefiero que me llaméis»*; formato 9 dígitos españoles `/^[6789][0-9]{8}$/` | `El teléfono es obligatorio si prefieres que te llamemos` / `Introduce un teléfono válido de 9 dígitos` |
| Prefiero que me llaméis (`#con-llamar`) | Casilla opcional que activa la obligatoriedad del teléfono | — |
| Motivo (`#con-motivo`) | Selección obligatoria (`required`) entre motivos propios de MyGaraje | `Este campo es obligatorio` |
| Mensaje (`#con-mensaje`) | Obligatorio (`required`), entre `minlength="10"` y `maxlength="300"`, con contador en vivo | `Este campo es obligatorio` / `Debe tener al menos 10 caracteres` / `No puede superar los 300 caracteres` |

#### Persistencia en cookies (Contacto)

| Cookie | Dato guardado | Regla |
| :--- | :--- | :--- |
| `contactoNombre` | Nombre del remitente | Se guarda 7 días (`path=/`) al enviar el formulario |
| `contactoCorreo` | Correo del remitente | Se guarda 7 días (`path=/`) al enviar el formulario |
| `contactoTelefono` | Teléfono del remitente | Se guarda 7 días (`path=/`) si tiene valor; si se envía vacío, se borra con `max-age=0; path=/` |

### Qué se ha hecho

- **Capa de datos (`js/almacen.js`):** CRUD completo (`obtenerTodos`, `obtenerPorId`, `crear`, `actualizar`, `borrar`) con `fetch` y `async/await` contra `json-server` (en Hito 2 usaba `localStorage`). Toda la app (motos, mantenimientos, usuarios y mensajes) accede a los datos únicamente a través de este módulo.
- **Módulo de validación (`js/validacion.js`):** funciones puras (`validarObligatorio`, `validarLongitud`, `validarEmail`, `validarPassword`, `validarRepetirPassword`, `validarFechaNacimiento`, `validarTelefono`) que devuelven el mensaje de error o `null`.
- **Navegación SPA (`index.html` y `js/main.js`):** vistas integradas sin recargar la página, manteniendo las secciones futuras de MyGaraje (*Añadir moto*, *Mapa* y *Guía*) en construcción y subpestañas dentro de *Acceso* y *Contacto*.
- **Formularios accesibles y persistencia:** validación con `novalidate`, lectura de atributos HTML (`required`, `minlength`, `maxlength`, `min`, `max`), control de estado tocado en `blur` e `input`, mensajes con `aria-invalid` y `aria-describedby`, foco al primer error en `submit`, delegación de eventos para editar/borrar con `confirm()`, guardado de usuarios sin contraseña (y selector de perfil activo) y cookies con caducidad de 7 días para recordar nombre, correo y teléfono en Contacto (borrando `contactoTelefono` con `max-age=0` si se envía vacío).

### Qué falta

- Completar las pantallas específicas de MyGaraje previstas para siguientes hitos: formulario de **Añadir moto** (con selector de seguimiento estimado u OBD y edición/borrado por perfil), **Mapa de talleres** y **Guía paso a paso**, además de los filtros de búsqueda en el garaje.

### Qué ha costado más

- Entender al principio cómo separar la lógica de almacenamiento en `js/almacen.js` usando `JSON.parse` y `JSON.stringify` sin mezclar funciones del DOM (`document.querySelectorAll`).
- Organizar todas las vistas de la SPA dentro de `index.html` sin duplicar identificadores y coordinar la validación en `blur` / `input` solo cuando el usuario ya había tocado el campo.

## Hito 3

### Carga asíncrona frente a datos en el código

- **Ventajas:** Los datos ya no están pegados en el código (`datos.js` desaparece) ni atrapados en el `localStorage` de un solo navegador; si se añaden motos, usuarios o mensajes desde otro sitio o se cambia `db.json`, la app los lee actualizados. Además, el filtro, la búsqueda y la ordenación los hace el servidor (`json-server`) sin tener que descargarlo todo y filtrarlo a mano.
- **Inconvenientes:** La app depende de que el servidor esté encendido y tarda un tiempo en responder, así que hay que controlar los estados de carga, lista vacía y error si el servidor se cae.
- **Qué ha cambiado en la app:** Todas las funciones de `js/almacen.js` ahora devuelven promesas usando `fetch`, y en `js/main.js` he tenido que pasar a `async/await` las funciones que cargan el garaje, el detalle de la moto, los usuarios, los mensajes y el login, metiendo `try/catch` para mostrar mensajes de error en pantalla y no vaciar los formularios si falla el guardado.

### Por qué `fetch` con `async/await` y no otras alternativas

- `XMLHttpRequest` funciona a base de eventos (`onload`, `onerror`) y queda mucho más largo y enrevesado de leer para peticiones sencillas.
- `fetch` con `.then()` encadenados evita los callbacks antiguos, pero cuando tienes varias peticiones seguidas o `try/catch` para errores se acaba formando una cadena larga de `.then()` y `.catch()`.
- Con `async/await` el código se lee de arriba abajo casi como si fuera síncrono y los errores (incluidos los que lanzamos cuando `!respuesta.ok`) se recogen en un único `try/catch`. Por ejemplo, en `js/almacen.js`:

```js
export async function crear(coleccion, dato) {
    const respuesta = await fetch(URL_API + '/' + coleccion, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dato)
    });
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al crear en ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}
```

### Qué protege y qué no el inicio de sesión simulado

- **Qué hace:** Comprueba en `json-server` si existe un usuario con ese `nombre` y `correo`, guarda la sesión en `sessionStorage` para que aguante mientras no se cierre la pestaña, muestra el nombre y el botón de cerrar sesión en la cabecera, y oculta el botón de «Añadir moto» o los botones de borrar usuarios y mensajes cuando no hay sesión iniciada.
- **Qué no protege:** No protege los datos reales. Ocultar botones en el navegador solo cambia la interfaz: cualquiera puede abrir la consola, `curl` o Postman y hacer un `DELETE` o `POST` directo a `http://localhost:3000/usuarios` porque `json-server` no valida permisos ni contraseñas.
- **Qué haría falta en una app real:** Un backend real que guarde las contraseñas con hash (por ejemplo bcrypt), compruebe las credenciales en el servidor, devuelva un token firmado o cookie `HttpOnly` (como JWT o sesión en servidor) y verifique en cada petición si el usuario tiene permiso antes de devolver o modificar datos.

### Petición real de la app frente al fichero de texto

- **Petición de búsqueda/filtro a la API:** Al buscar `"Yamaha"`, filtrar por `"Alerta urgente"` y ordenar por kilómetros descendentes, se hace un `GET` a `http://localhost:3000/motos?q=Yamaha&estado=Alerta%20urgente&_sort=kmActuales&_order=desc`. Los criterios van en la **URL** (codificados con `encodeURIComponent`), el **cuerpo** va vacío porque es un `GET`, y la respuesta llega en **JSON** (leída con `respuesta.json()`). En cambio, al guardar un usuario o mensaje con `POST`, el cuerpo sí lleva los datos en JSON (`JSON.stringify(dato)`) con la cabecera `Content-Type: application/json`.
- **Petición del fichero de texto (`ayuda.txt`):** Se hace un `GET` a `./ayuda.txt`, sin parámetros ni cuerpo, y como no es JSON sino texto plano, se lee con `respuesta.text()` para pintarlo en la sección **Guía**.

## Hito 4

### Qué hace ahora la app como SPA

- La aplicación funciona como una SPA sobre un único `index.html`: el router por hash (`js/router.js`, clase `Router`) muestra/oculta vistas (`<section class="vista">`) sin recargar la página completa.
- Las rutas vacías o inexistentes redirigen a `#/garaje`. Las rutas que requieren sesión redirigen automáticamente a `#/login` si no hay usuario activo en `sessionStorage`.
- Los datos se cargan y guardan de forma asíncrona con `fetch` + `async/await` contra `json-server` (`js/almacen.js`): motos, mantenimientos, usuarios, mensajes y talleres.
- Las decisiones de diseño y el análisis POO de `class Router` están en [`DECISIONES.md`](./DECISIONES.md).

### Mapa de rutas

| Ruta | Vista | Requiere sesión |
| :--- | :--- | :--- |
| `#/garaje` | `vista-listado` | No |
| `#/moto/:id` | `vista-detalle` | No (las acciones de editar/borrar moto y gestionar mantenimientos sí requieren sesión) |
| `#/anadir-moto` | `vista-anadir` | Sí |
| `#/editar-moto/:id` | `vista-anadir` (modo edición) | Sí |
| `#/talleres` | `vista-talleres` | No |
| `#/guia` | `vista-guia` | No |
| `#/login` | `vista-login` | No |
| `#/registro` | `vista-registro` | No |
| `#/usuarios` | `vista-usuarios` | Sí |
| `#/contacto` | `vista-contacto` | No |
| `#/mensajes` | `vista-mensajes` | Sí |