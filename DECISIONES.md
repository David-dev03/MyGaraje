# Decisiones de diseño y trabajo con el agente — MyGaraje (Hito 4)

## 2026-12-14 · Trozo 1 · Enrutador SPA por hash (`class Router`) y vistas protegidas

- **Qué le pedí al agente (`opencode`):** Convertir la aplicación multipágina en una SPA real sobre un único `index.html` eliminando los HTML sueltos antiguos y creando una clase `Router` propia en `js/router.js` con rutas hash (`#/garaje`, `#/moto/:id`, `#/anadir-moto`, `#/talleres`, `#/guia`, `#/login`, `#/registro`, `#/usuarios`, `#/contacto`, `#/mensajes`) y redirección automática a `#/login` en las vistas que requieren sesión.
- **Qué cambié yo y por qué:**
  1. **Desacoplar `Router` de `sessionStorage`:** El agente había leído `sessionStorage.getItem('usuarioActivo')` directamente dentro de `js/router.js`. Lo cambié para pasar una función `comprobarSesion` al `constructor(comprobarSesion)` desde `js/main.js`, de forma que el enrutador solo pregunte si hay sesión sin depender de cómo o dónde se guarda.
  2. **Flujo sin sesión en Contacto y Registro:** Como `#/mensajes` y `#/usuarios` pasaron a requerir sesión, enviar un mensaje de contacto sin haber iniciado sesión redirigía de golpe al login sin avisar. Ajusté `manejarSubmitContacto` para que, si no hay sesión, muestre un aviso de confirmación en la propia vista de contacto, y `manejarSubmitRegistro` para llevar a `#/login` cuando el usuario aún no tiene sesión abierta.
  3. **Resaltado del menú activo:** Añadí `vista-detalle` y `vista-anadir` en `obtenerVistaMenu` para que el enlace **Garaje** del menú superior siga marcado como activo al ver o añadir una moto.
- **Ayuda de la IA:** Generó la estructura inicial de `js/router.js` con soporte de parámetros dinámicos (`:id`), actualizó los atributos `data-ruta` en `index.html` y `js/ui.js` y verificó `npm run lint`.

### Características de la Orientación a Objetos (POO) de JavaScript reconocidas en `class Router`

- **Declaración de clase (`class Router`) e instanciación (`new Router(...)`):** Permite crear un objeto enrutador propio a partir de una plantilla con estado y comportamiento agrupados.
- **Método `constructor(comprobarSesion)`:** Inicializa las propiedades de estado de la instancia (`this.rutas`, `this.alResolver`, `this.rutaActual` y `this.comprobarSesion`) en el momento de hacer `new Router(...)`.
- **Estado y métodos de instancia (`this`):** Métodos como `registrar()`, `buscarRuta()`, `navegar()`, `resolver()`, `mostrarVista()` e `iniciar()` operan sobre los datos internos de esa instancia mediante `this`.
- **Conservación del contexto `this` en eventos:** En `iniciar()`, al pasar un callback tradicional a `window.addEventListener('hashchange', ...)`, se guarda la referencia `const self = this` para que al dispararse el evento del navegador se invoque `self.resolver()` sobre la instancia de `Router` y no sobre `window`.
- **Encapsulación y separación de responsabilidades:** `js/main.js` no manipula directamente el array interno de rutas ni el parseo del hash, sino que interactúa con la clase únicamente a través de sus métodos públicos (`registrar`, `establecerAlResolver`, `navegar`, `iniciar`, `obtenerRutaActual`).

## 2026-12-14 · Trozo 2 (Hito 4) · Formulario de moto: edición por ruta y borrado en cascada

- **Decisión (alumno):** (1) Reutilizar `#vista-anadir` y `#form-moto` para alta y edición, pero con ruta propia `#/editar-moto/:id` (2 segmentos, como `#/moto/:id`) y `idMotoEditando` en `main.js`, para no duplicar formulario y poder recargar sin perder la moto editada. (2) Al borrar una moto, borrar antes sus mantenimientos asociados (`DELETE` en bucle `for` secuencial por `motoId`) y luego borrar la moto, para no dejar datos huérfanos en `db.json`.
- **Alternativas consideradas:** Edición en `#/anadir-moto` solo con estado en memoria (se pierde al recargar) o ruta `#/moto/:id/editar` (3 segmentos, más compleja sin ventaja clara aquí). Borrado solo de la moto (deja huérfanos/alertas "Moto no encontrada") o solo filtrado en UI (maquilla la incoherencia).
- **Ayuda de la IA:** Explicó ventajas/costes de cada opción sobre el `Router` actual y la coherencia de `db.json`; el alumno eligió A/A y fijó la validación de matrícula (4 dígitos + 3 consonantes válidas, espacio opcional al escribir, guardar normalizada como `1234 MKL`).

## 2026-12-14 · Trozo 3 (Hito 4) · Mantenimientos en detalle: formulario estático y marcar completado

- **Decisión (alumno):** (1) Poner un único `#form-mantenimiento` estático en `index.html` dentro de `#vista-detalle` (oculto sin sesión o si falla la carga), manteniendo el historial/ficha como contenido dinámico en un contenedor propio; reutilizar el formulario para crear/editar con `idMantenimientoEditando` y "Cancelar edición". Se elige frente a generarlo en `renderDetalleMoto` para registrar `blur/input/submit` una sola vez al arrancar (patrón de los otros formularios) y no reenganchar eventos al repintar. (2) "Marcar como completado" cambia solo `estado` a `"Completado"` (conserva fecha/km/coste/notas) y se guarda con `obtenerPorId` + `actualizar` (`PUT`) reutilizando `js/almacen.js`, sin añadir `PATCH`.
- **Alternativas consideradas:** Formulario dinámico dentro de `renderDetalleMoto` (exige delegación/reenganche al repintar) o vista/ruta aparte (saca al usuario del detalle). Para completado: `PATCH` nuevo en `almacen.js` (1 petición, pero amplía la API) o cambiar también la fecha a hoy (pisa el dato original).
- **Ayuda de la IA:** Comparó coste de reenganche de eventos en HTML dinámico vs formulario estático y el impacto de GET+PUT frente a PATCH/fecha automática; el alumno eligió B/A.

## 2026-12-14 · Trozo 4 (Hito 4) · Vista Talleres: zonas fijas y filtro en servidor

- **Decisión (alumno):** Usar talleres de Cádiz y la Bahía con zonas reales (`Cádiz Centro`, `Zona Franca`, `San Fernando`, `El Puerto`) y dejar `Chiclana` en el `<select>` sin talleres en `db.json` para probar el estado vacío. El filtro por zona se resuelve en servidor (`obtenerTodos('talleres','zona=...')`) con opciones fijas en `index.html` más "Todas las zonas" (`value=""`), mismo patrón que `#filtro-estado`.
- **Alternativas consideradas:** Solo zonas con datos (dificulta probar vacío) o generar opciones dinámicamente (petición/proceso extra y más complejidad).
- **Ayuda de la IA:** Comparó las opciones y señaló que la coincidencia exacta de zona con `json-server` encaja con opciones fijas; el alumno eligió A.
