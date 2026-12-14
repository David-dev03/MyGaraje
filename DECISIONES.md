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
