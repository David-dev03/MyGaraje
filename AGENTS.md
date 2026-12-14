# AGENTS.md — MyGaraje

## Proyecto y estructura

MyGaraje es una aplicación web SPA (Single Page Application) de Desarrollo Web en Entorno Cliente (2º DAW) para controlar el kilometraje, alertas e historial de mantenimientos de motos, consultar una guía rápida y localizar talleres cercanos.

Estructura del repositorio:

- `index.html`: único documento HTML con todas las vistas (`<section class="vista">`).
- `css/styles.css`: estilos propios con variables CSS y diseño responsive.
- `js/almacen.js`: capa de acceso a datos con `fetch` y `async/await` contra `json-server` (`http://localhost:3000`).
- `js/validacion.js`: funciones puras de validación que devuelven el texto de error o `null`.
- `js/ui.js`: funciones de renderizado en el DOM.
- `js/router.js`: clase `Router` propia con enrutamiento por hash (`#/...`) y protección de rutas que requieren sesión.
- `js/main.js`: coordinación de eventos, sesión en `sessionStorage`, cookies de contacto y carga de vistas.
- `db.json`: base de datos para `json-server`.
- `ayuda.txt`: guía rápida cargada como texto plano con `fetch` y `response.text()`.

## Comandos y comprobaciones

- Arrancar API falsa: `npm run api` (`json-server --watch db.json` en `http://localhost:3000`).
- Comprobar calidad del código: `npm run lint` (ESLint debe pasar siempre con **0 errores**). No hay suite `npm test` configurada en este proyecto individual.

## Estilo de código e idioma (MUY IMPORTANTE)

- **JavaScript base de 2º DAW (ES Modules) sin ninguna librería externa en el cliente.**
- Todo en **español** (explicaciones, nombres de variables/funciones/clases, rutas y commits).
- Escribe código sencillo, directo y fácil de defender en clase:
  - Usa bucles `for` clásicos, condicionales `if / else` simples y funciones claras.
  - Usa `async / await` secuencial (una petición tras otra, **sin** `Promise.all` ni desestructuraciones complejas).
  - Construye las consultas de URL con cadenas simples y `encodeURIComponent` (**sin** `URLSearchParams`).
  - No uses `.closest()`, ni `Boolean(...)`, ni `delete` sobre `dataset`, ni sintaxis rebuscada.
  - En todos los bloques `catch (error)` registra `console.error(error);`.
  - En los formularios mantén el patrón accesible del proyecto: `novalidate`, `aria-describedby`, `aria-invalid`, marca `data-tocado` en `blur` e `input`, y foco al primer campo inválido en `submit`.

## Límites del agente

- **Nunca:** añadir librerías o frameworks, desactivar reglas de `eslint.config.mjs`, romper funciones ya existentes de hitos anteriores (`resumenPendientesMoto`, `contarPendientesMoto`, login, registro, contacto con cookies, filtros en servidor o `ayuda.txt`), ni hacer `git commit` o `git push` sin que el estudiante lo pida.

## Método

Carga y aplica siempre la skill `metodo-dawfs` de `.opencode/skills/metodo-dawfs/SKILL.md`
antes de diseñar, implementar, dividir trabajo en issues o depurar en este proyecto.
Si no puedes cargarla, avisa al estudio y espera a que esté disponible antes de
continuar con esa tarea.

Habla en español, trabaja por trozos con **[PLAN]** aprobado y no edites nada sin él.
Registra en `DECISIONES.md` cada decisión con consecuencias al cerrar su trozo
(entrada breve: fecha, trozo, decisión de la persona y ayuda de la IA), sin esperar
a que nadie te lo recuerde.
