import { obtenerTodos, obtenerPorId, crear, actualizar, borrar } from './almacen.js';
import {
    validarObligatorio,
    validarLongitud,
    validarEmail,
    validarPassword,
    validarRepetirPassword,
    validarFechaNacimiento,
    validarTelefono,
    validarMatricula,
    validarNumeroEntero,
    validarNumero
} from './validacion.js';
import {
    renderListadoMotos,
    renderAlertas,
    renderDetalleMoto,
    renderUsuarios,
    renderMensajes,
    renderMenu,
    resaltarEnlaceActivo,
    renderEstadoCarga,
    renderEstadoError,
    renderTextoAyuda,
    renderEstadoSesion,
    renderTalleres
} from './ui.js';
import { Router } from './router.js';

const enlacesMenu = [
    { texto: 'Garaje', vista: 'vista-listado', href: '#/garaje' },
    { texto: 'Mapa', vista: 'vista-talleres', href: '#/talleres' },
    { texto: 'Guía', vista: 'vista-guia', href: '#/guia' },
    { texto: 'Acceso', vista: 'vista-login', href: '#/login' },
    { texto: 'Contacto', vista: 'vista-contacto', href: '#/contacto' }
];

const vistaDetalle = document.querySelector('#vista-detalle');
const tituloGaraje = document.querySelector('#titulo-garaje');
const btnAnadirMoto = document.querySelector('.btn-anadir-moto');
const estadoSesion = document.querySelector('#estado-sesion');
const buscadorMotos = document.querySelector('#buscador-motos');
const filtroEstado = document.querySelector('#filtro-estado');
const ordenMotos = document.querySelector('#orden-motos');
const contenedorMotos = document.querySelector('#contenedor-motos');
const contenedorAlertas = document.querySelector('#contenedor-alertas');

const formLogin = document.querySelector('#form-login');
const loginNombre = document.querySelector('#login-nombre');
const loginCorreo = document.querySelector('#login-correo');
const btnLogin = document.querySelector('#btn-login');
const errorFormLogin = document.querySelector('#error-form-login');

const formRegistro = document.querySelector('#form-registro');
const tituloRegistro = document.querySelector('#titulo-registro');
const btnGuardarUsuario = document.querySelector('#btn-guardar-usuario');
const btnCancelarEdicion = document.querySelector('#btn-cancelar-edicion');
const contenedorUsuarios = document.querySelector('#contenedor-usuarios');

const regNombre = document.querySelector('#reg-nombre');
const regCorreo = document.querySelector('#reg-correo');
const regPassword = document.querySelector('#reg-password');
const regRepetir = document.querySelector('#reg-repetir');
const grupoRegPassword = document.querySelector('#grupo-reg-password');
const grupoRegRepetir = document.querySelector('#grupo-reg-repetir');
const regFecha = document.querySelector('#reg-fecha');
const regCondiciones = document.querySelector('#reg-condiciones');
const errorFormRegistro = document.querySelector('#error-form-registro');
const errorUsuarios = document.querySelector('#error-usuarios');

const formContacto = document.querySelector('#form-contacto');
const contenedorMensajes = document.querySelector('#contenedor-mensajes');
const conNombre = document.querySelector('#con-nombre');
const conCorreo = document.querySelector('#con-correo');
const conTelefono = document.querySelector('#con-telefono');
const conLlamar = document.querySelector('#con-llamar');
const conMotivo = document.querySelector('#con-motivo');
const conMensaje = document.querySelector('#con-mensaje');
const contadorMensaje = document.querySelector('#contador-mensaje');
const errorFormContacto = document.querySelector('#error-form-contacto');
const avisoFormContacto = document.querySelector('#aviso-form-contacto');
const errorMensajes = document.querySelector('#error-mensajes');
const contenidoAyuda = document.querySelector('#contenido-ayuda');

const filtroZonaTalleres = document.querySelector('#filtro-zona-talleres');
const contenedorTalleres = document.querySelector('#contenedor-talleres');

const formMoto = document.querySelector('#form-moto');
const tituloFormMoto = document.querySelector('#titulo-form-moto');
const motoMarca = document.querySelector('#moto-marca');
const motoModelo = document.querySelector('#moto-modelo');
const motoAnio = document.querySelector('#moto-anio');
const motoMatricula = document.querySelector('#moto-matricula');
const motoKm = document.querySelector('#moto-km');
const motoAceite = document.querySelector('#moto-aceite');
const motoSeguimiento = document.querySelector('#moto-seguimiento');
const motoEstado = document.querySelector('#moto-estado');
const errorFormMoto = document.querySelector('#error-form-moto');
const btnGuardarMoto = document.querySelector('#btn-guardar-moto');

const contenidoDetalle = document.querySelector('#contenido-detalle');
const bloqueFormMantenimiento = document.querySelector('#bloque-form-mantenimiento');
const formMantenimiento = document.querySelector('#form-mantenimiento');
const tituloFormMantenimiento = document.querySelector('#titulo-form-mantenimiento');
const mantTitulo = document.querySelector('#mant-titulo');
const mantFecha = document.querySelector('#mant-fecha');
const mantKm = document.querySelector('#mant-km');
const mantModalidad = document.querySelector('#mant-modalidad');
const mantCoste = document.querySelector('#mant-coste');
const mantEstado = document.querySelector('#mant-estado');
const mantNotas = document.querySelector('#mant-notas');
const errorFormMantenimiento = document.querySelector('#error-form-mantenimiento');
const btnGuardarMantenimiento = document.querySelector('#btn-guardar-mantenimiento');
const btnCancelarEdicionMantenimiento = document.querySelector('#btn-cancelar-edicion-mantenimiento');

let idUsuarioEditando = null;
let idMotoEditando = null;
let idMotoDetalleActual = null;
let idMantenimientoEditando = null;
const router = new Router(function () {
    return obtenerUsuarioActivo() !== null;
});

function obtenerFechaHoy() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    let mes = String(hoy.getMonth() + 1);
    let dia = String(hoy.getDate());

    if (mes.length < 2) {
        mes = '0' + mes;
    }
    if (dia.length < 2) {
        dia = '0' + dia;
    }
    return anio + '-' + mes + '-' + dia;
}

function mostrarErrorGeneral(elemento, mensaje) {
    if (!elemento) {
        return;
    }
    if (mensaje) {
        elemento.textContent = mensaje;
        elemento.classList.remove('oculto');
    } else {
        elemento.textContent = '';
        elemento.classList.add('oculto');
    }
}

function obtenerUsuarioActivo() {
    const guardado = sessionStorage.getItem('usuarioActivo');
    if (!guardado) {
        return null;
    }
    return JSON.parse(guardado);
}

function guardarUsuarioActivo(usuario) {
    sessionStorage.setItem('usuarioActivo', JSON.stringify(usuario));
}

function cerrarSesion() {
    sessionStorage.removeItem('usuarioActivo');
}

function actualizarInterfazSesion() {
    const usuario = obtenerUsuarioActivo();
    renderEstadoSesion(usuario, estadoSesion);

    if (usuario) {
        tituloGaraje.textContent = 'MyGaraje · ' + usuario.nombre;
        btnAnadirMoto.classList.remove('oculto');
    } else {
        tituloGaraje.textContent = 'MyGaraje';
        btnAnadirMoto.classList.add('oculto');
    }
}

async function pintarUsuarios() {
    mostrarErrorGeneral(errorUsuarios, null);
    renderEstadoCarga(contenedorUsuarios, 'Cargando usuarios...');
    try {
        const lista = await obtenerTodos('usuarios');
        const usuarioActivo = obtenerUsuarioActivo();
        let idActivo = null;
        let haySesion = false;

        if (usuarioActivo !== null) {
            idActivo = usuarioActivo.id;
            haySesion = true;
        }
        renderUsuarios(lista, contenedorUsuarios, idActivo, haySesion);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenedorUsuarios, 'No se pudieron cargar los usuarios. Comprueba que la API está encendida.');
    }
}

async function buscarMotoPorId(idBuscado) {
    const moto = await obtenerPorId('motos', idBuscado);
    return moto;
}

async function buscarMantenimientosDeMoto(idBuscado) {
    const consulta = 'motoId=' + idBuscado;
    const mantenimientos = await obtenerTodos('mantenimientos', consulta);
    return mantenimientos;
}

export async function resumenPendientesMoto(id) {
    const idNumerico = Number(id);
    const moto = await buscarMotoPorId(idNumerico);

    if (!moto) {
        return {
            encontrada: false,
            mensaje: 'No existe ninguna moto con el id ' + id
        };
    }

    const mantenimientosMoto = await buscarMantenimientosDeMoto(idNumerico);
    const pendientes = mantenimientosMoto.filter(function (mantenimiento) {
        return mantenimiento.estado === 'Pendiente';
    });

    pendientes.sort(function (a, b) {
        if (a.fecha < b.fecha) {
            return -1;
        }
        if (a.fecha > b.fecha) {
            return 1;
        }
        return 0;
    });

    const titulosPendientes = pendientes.map(function (mantenimiento) {
        return mantenimiento.titulo;
    });

    return {
        encontrada: true,
        moto: moto,
        totalMantenimientos: mantenimientosMoto.length,
        totalPendientes: pendientes.length,
        titulosPendientes: titulosPendientes
    };
}

export function contarPendientesMoto(motoId, listaMantenimientos) {
    let contador = 0;
    for (let i = 0; i < listaMantenimientos.length; i++) {
        const m = listaMantenimientos[i];
        if (Number(m.motoId) === Number(motoId) && m.estado === 'Pendiente') {
            contador = contador + 1;
        }
    }
    return contador;
}

function obtenerVistaMenu(idVista) {
    if (idVista === 'vista-detalle' || idVista === 'vista-anadir') {
        return 'vista-listado';
    }
    if (idVista === 'vista-usuarios' || idVista === 'vista-registro') {
        return 'vista-login';
    }
    if (idVista === 'vista-mensajes') {
        return 'vista-contacto';
    }
    return idVista;
}

function manejarClicRuta(event) {
    const rutaDestino = event.target.getAttribute('data-ruta');
    if (!rutaDestino) {
        return;
    }
    event.preventDefault();
    router.navegar(rutaDestino);
}

async function mostrarDetalle(motoId) {
    idMotoDetalleActual = Number(motoId);
    bloqueFormMantenimiento.classList.add('oculto');
    limpiarFormularioMantenimiento();
    renderEstadoCarga(contenidoDetalle, 'Cargando ficha de la moto...');

    try {
        const motoSeleccionada = await buscarMotoPorId(motoId);
        const mantenimientosAsociados = await buscarMantenimientosDeMoto(motoId);

        if (!motoSeleccionada) {
            renderEstadoError(contenidoDetalle, 'No se encontró la moto solicitada.');
            return;
        }
        const haySesion = obtenerUsuarioActivo() !== null;
        renderDetalleMoto(motoSeleccionada, mantenimientosAsociados, contenidoDetalle, haySesion);
        if (haySesion) {
            bloqueFormMantenimiento.classList.remove('oculto');
        }
    } catch (error) {
        console.error(error);
        contenidoDetalle.innerHTML =
            '<button type="button" class="btn-secundario" data-ruta="#/garaje">← Volver a Mis motos</button>' +
            '<p class="estado-error" role="alert">No se pudo cargar el detalle de la moto. Comprueba que la API está encendida.</p>';
    }
}

async function manejarClicDetalle(event) {
    if (event.target.classList.contains('btn-borrar-moto')) {
        const idMoto = Number(event.target.dataset.id);
        if (confirm('¿Seguro que quieres borrar esta moto y sus mantenimientos?')) {
            try {
                const mantenimientos = await obtenerTodos('mantenimientos', 'motoId=' + idMoto);
                for (let i = 0; i < mantenimientos.length; i++) {
                    await borrar('mantenimientos', mantenimientos[i].id);
                }
                await borrar('motos', idMoto);
                await cargarGaraje();
                router.navegar('#/garaje');
            } catch (error) {
                console.error(error);
                const errorDetalle = document.querySelector('#error-detalle-moto');
                mostrarErrorGeneral(errorDetalle, 'No se pudo borrar la moto. Comprueba que la API está encendida.');
            }
        }
        return;
    }

    if (event.target.classList.contains('btn-editar-mantenimiento')) {
        const idMantenimiento = Number(event.target.dataset.id);
        await cargarMantenimientoEnFormulario(idMantenimiento);
        return;
    }

    if (event.target.classList.contains('btn-borrar-mantenimiento')) {
        const idMantenimiento = Number(event.target.dataset.id);
        if (confirm('¿Seguro que quieres borrar este mantenimiento?')) {
            try {
                await borrar('mantenimientos', idMantenimiento);
                await mostrarDetalle(idMotoDetalleActual);
                await cargarGaraje();
            } catch (error) {
                console.error(error);
                mostrarErrorGeneral(errorFormMantenimiento, 'No se pudo borrar el mantenimiento. Comprueba que la API está encendida.');
            }
        }
        return;
    }

    if (event.target.classList.contains('btn-completar-mantenimiento')) {
        const idMantenimiento = Number(event.target.dataset.id);
        try {
            const mantenimiento = await obtenerPorId('mantenimientos', idMantenimiento);
            const datosMantenimiento = {
                motoId: mantenimiento.motoId,
                titulo: mantenimiento.titulo,
                fecha: mantenimiento.fecha,
                km: mantenimiento.km,
                modalidad: mantenimiento.modalidad,
                coste: mantenimiento.coste,
                estado: 'Completado',
                notas: mantenimiento.notas
            };
            await actualizar('mantenimientos', idMantenimiento, datosMantenimiento);
            await mostrarDetalle(idMotoDetalleActual);
            await cargarGaraje();
        } catch (error) {
            console.error(error);
            mostrarErrorGeneral(errorFormMantenimiento, 'No se pudo marcar el mantenimiento como completado. Comprueba que la API está encendida.');
        }
    }
}

function manejarClicMotos(event) {
    if (!event.target.classList.contains('btn-ver-moto')) {
        return;
    }

    const motoId = Number(event.target.dataset.id);
    router.navegar('#/moto/' + motoId);
}

function mostrarErrorCampo(campo, mensaje) {
    const idError = campo.getAttribute('aria-describedby');
    const cajaError = document.querySelector('#' + idError);

    if (mensaje) {
        cajaError.textContent = mensaje;
        campo.setAttribute('aria-invalid', 'true');
    } else {
        cajaError.textContent = '';
        campo.setAttribute('aria-invalid', 'false');
    }
}

function obtenerLimitesCampo(campo) {
    let min = null;
    let max = null;

    if (campo.minLength > 0) {
        min = campo.minLength;
    }
    if (campo.maxLength > 0) {
        max = campo.maxLength;
    }
    return { min: min, max: max };
}

function obtenerErrorRegistro(campo) {
    if (campo.type === 'checkbox') {
        if (campo.required && !campo.checked) {
            return 'Debes aceptar las condiciones de uso';
        }
        return null;
    }

    if (campo.required) {
        const errorObligatorio = validarObligatorio(campo.value);
        if (errorObligatorio) {
            return errorObligatorio;
        }
    }

    if (campo.id === 'reg-nombre') {
        const limites = obtenerLimitesCampo(campo);
        return validarLongitud(campo.value, limites.min, limites.max);
    }

    if (campo.id === 'reg-correo') {
        return validarEmail(campo.value);
    }

    if (campo.id === 'reg-password') {
        return validarPassword(campo.value);
    }

    if (campo.id === 'reg-repetir') {
        return validarRepetirPassword(campo.value, regPassword.value);
    }

    if (campo.id === 'reg-fecha') {
        if (campo.min && campo.value < campo.min) {
            return 'La fecha no puede ser anterior a ' + campo.min;
        }
        if (campo.max && campo.value > campo.max) {
            return 'La fecha no puede ser posterior a ' + campo.max;
        }
        return validarFechaNacimiento(campo.value, 16);
    }

    return null;
}

function validarCampoRegistro(campo) {
    const error = obtenerErrorRegistro(campo);
    mostrarErrorCampo(campo, error);
    return error === null;
}

function limpiarFormularioRegistro() {
    formRegistro.reset();
    idUsuarioEditando = null;
    tituloRegistro.textContent = 'Registro de usuario';
    btnGuardarUsuario.textContent = 'Registrarme';
    btnCancelarEdicion.classList.add('oculto');
    grupoRegPassword.classList.remove('oculto');
    grupoRegRepetir.classList.remove('oculto');
    mostrarErrorGeneral(errorFormRegistro, null);

    const campos = [regNombre, regCorreo, regPassword, regRepetir, regFecha, regCondiciones];
    for (let i = 0; i < campos.length; i++) {
        campos[i].removeAttribute('data-tocado');
        mostrarErrorCampo(campos[i], null);
    }
}

function obtenerErrorLogin(campo) {
    if (campo.required) {
        const errorObligatorio = validarObligatorio(campo.value);
        if (errorObligatorio) {
            return errorObligatorio;
        }
    }
    if (campo.id === 'login-nombre') {
        const limites = obtenerLimitesCampo(campo);
        return validarLongitud(campo.value, limites.min, limites.max);
    }
    if (campo.id === 'login-correo') {
        return validarEmail(campo.value);
    }
    return null;
}

function validarCampoLogin(campo) {
    const error = obtenerErrorLogin(campo);
    mostrarErrorCampo(campo, error);
    return error === null;
}

function limpiarFormularioLogin() {
    formLogin.reset();
    mostrarErrorGeneral(errorFormLogin, null);
    const campos = [loginNombre, loginCorreo];
    for (let i = 0; i < campos.length; i++) {
        campos[i].removeAttribute('data-tocado');
        mostrarErrorCampo(campos[i], null);
    }
}

function manejarBlurLogin(event) {
    const campo = event.target;
    campo.dataset.tocado = 'true';
    validarCampoLogin(campo);
}

function manejarInputLogin(event) {
    const campo = event.target;
    if (campo.dataset.tocado === 'true') {
        validarCampoLogin(campo);
    }
}

async function manejarSubmitLogin(event) {
    event.preventDefault();
    mostrarErrorGeneral(errorFormLogin, null);

    const campos = [loginNombre, loginCorreo];
    let primerCampoConError = null;

    for (let i = 0; i < campos.length; i++) {
        campos[i].dataset.tocado = 'true';
        const esValido = validarCampoLogin(campos[i]);
        if (!esValido && !primerCampoConError) {
            primerCampoConError = campos[i];
        }
    }

    if (primerCampoConError) {
        primerCampoConError.focus();
        return;
    }

    const nombre = encodeURIComponent(loginNombre.value.trim());
    const correo = encodeURIComponent(loginCorreo.value.trim());
    const consulta = 'nombre=' + nombre + '&correo=' + correo;

    btnLogin.disabled = true;
    try {
        const encontrados = await obtenerTodos('usuarios', consulta);
        if (encontrados.length === 0) {
            mostrarErrorGeneral(errorFormLogin, 'No existe ningún usuario con ese nombre y correo.');
            return;
        }
        guardarUsuarioActivo(encontrados[0]);
        limpiarFormularioLogin();
        actualizarInterfazSesion();
        await pintarUsuarios();
        await pintarMensajes();
        router.navegar('#/garaje');
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormLogin, 'No se pudo comprobar el acceso. Comprueba que la API está encendida.');
    } finally {
        btnLogin.disabled = false;
    }
}

function manejarBlurRegistro(event) {
    const campo = event.target;
    campo.dataset.tocado = 'true';
    validarCampoRegistro(campo);
}

function manejarInputRegistro(event) {
    const campo = event.target;
    if (campo.dataset.tocado === 'true') {
        validarCampoRegistro(campo);
    }
    if (campo.id === 'reg-password' && regRepetir.dataset.tocado === 'true') {
        validarCampoRegistro(regRepetir);
    }
}

async function manejarSubmitRegistro(event) {
    event.preventDefault();
    mostrarErrorGeneral(errorFormRegistro, null);

    let campos = [regNombre, regCorreo, regPassword, regRepetir, regFecha, regCondiciones];
    if (idUsuarioEditando !== null) {
        campos = [regNombre, regCorreo, regFecha, regCondiciones];
    }

    let primerCampoConError = null;

    for (let i = 0; i < campos.length; i++) {
        campos[i].dataset.tocado = 'true';
        const esValido = validarCampoRegistro(campos[i]);
        if (!esValido && !primerCampoConError) {
            primerCampoConError = campos[i];
        }
    }

    if (primerCampoConError) {
        primerCampoConError.focus();
        return;
    }

    const datosUsuario = {
        nombre: regNombre.value.trim(),
        correo: regCorreo.value.trim(),
        fechaNacimiento: regFecha.value,
        condicionesAceptadas: regCondiciones.checked
    };

    btnGuardarUsuario.disabled = true;
    try {
        if (idUsuarioEditando !== null) {
            await actualizar('usuarios', idUsuarioEditando, datosUsuario);
        } else {
            await crear('usuarios', datosUsuario);
        }
        limpiarFormularioRegistro();
        await pintarUsuarios();
        if (obtenerUsuarioActivo() !== null) {
            router.navegar('#/usuarios');
        } else {
            router.navegar('#/login');
        }
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormRegistro, 'No se pudo guardar el usuario. Comprueba que la API está encendida.');
    } finally {
        btnGuardarUsuario.disabled = false;
    }
}

async function manejarClicUsuarios(event) {
    mostrarErrorGeneral(errorUsuarios, null);

    if (event.target.classList.contains('btn-borrar-usuario')) {
        const id = Number(event.target.dataset.id);
        if (confirm('¿Seguro que quieres borrar este usuario?')) {
            try {
                await borrar('usuarios', id);
                const usuarioActivo = obtenerUsuarioActivo();
                if (usuarioActivo && usuarioActivo.id === id) {
                    cerrarSesion();
                    actualizarInterfazSesion();
                    await pintarMensajes();
                    const rutaActual = router.obtenerRutaActual();
                    if (rutaActual && rutaActual.requiereSesion) {
                        router.navegar('#/login');
                    }
                }
                await pintarUsuarios();
            } catch (error) {
                console.error(error);
                mostrarErrorGeneral(errorUsuarios, 'No se pudo borrar el usuario. Comprueba que la API está encendida.');
            }
        }
        return;
    }

    if (event.target.classList.contains('btn-editar-usuario')) {
        const id = Number(event.target.dataset.id);
        try {
            const usuario = await obtenerPorId('usuarios', id);
            if (!usuario) {
                return;
            }

            limpiarFormularioRegistro();
            idUsuarioEditando = id;
            regNombre.value = usuario.nombre;
            regCorreo.value = usuario.correo;
            regFecha.value = usuario.fechaNacimiento;
            regCondiciones.checked = usuario.condicionesAceptadas;
            grupoRegPassword.classList.add('oculto');
            grupoRegRepetir.classList.add('oculto');

            tituloRegistro.textContent = 'Editar usuario';
            btnGuardarUsuario.textContent = 'Guardar cambios';
            btnCancelarEdicion.classList.remove('oculto');
            router.navegar('#/registro');
        } catch (error) {
            console.error(error);
            mostrarErrorGeneral(errorUsuarios, 'No se pudo cargar el usuario para editar.');
        }
    }
}

function guardarCookie(nombreCookie, valor, dias) {
    const fecha = new Date();
    fecha.setTime(fecha.getTime() + dias * 24 * 60 * 60 * 1000);
    document.cookie = nombreCookie + '=' + encodeURIComponent(valor) + '; expires=' + fecha.toUTCString() + '; path=/';
}

function borrarCookie(nombreCookie) {
    document.cookie = nombreCookie + '=; max-age=0; path=/';
}

function leerCookie(nombreCookie) {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
        const trozo = cookies[i].trim();
        if (trozo.indexOf(nombreCookie + '=') === 0) {
            return decodeURIComponent(trozo.substring(nombreCookie.length + 1));
        }
    }
    return '';
}

function cargarContactoDesdeCookie() {
    const nombreGuardado = leerCookie('contactoNombre');
    const correoGuardado = leerCookie('contactoCorreo');
    const telefonoGuardado = leerCookie('contactoTelefono');

    if (nombreGuardado !== '') {
        conNombre.value = nombreGuardado;
        conNombre.dataset.tocado = 'true';
        validarCampoContacto(conNombre);
    }
    if (correoGuardado !== '') {
        conCorreo.value = correoGuardado;
        conCorreo.dataset.tocado = 'true';
        validarCampoContacto(conCorreo);
    }
    if (telefonoGuardado !== '') {
        conTelefono.value = telefonoGuardado;
        conTelefono.dataset.tocado = 'true';
        validarCampoContacto(conTelefono);
    }
}

function actualizarContadorMensaje() {
    let max = 300;
    if (conMensaje.maxLength > 0) {
        max = conMensaje.maxLength;
    }
    contadorMensaje.textContent = conMensaje.value.length + ' / ' + max;
}

function obtenerErrorContacto(campo) {
    if (campo.id === 'con-llamar') {
        return null;
    }

    if (campo.required) {
        const errorObligatorio = validarObligatorio(campo.value);
        if (errorObligatorio) {
            return errorObligatorio;
        }
    }

    if (campo.id === 'con-nombre' || campo.id === 'con-mensaje') {
        const limites = obtenerLimitesCampo(campo);
        return validarLongitud(campo.value, limites.min, limites.max);
    }

    if (campo.id === 'con-correo') {
        return validarEmail(campo.value);
    }

    if (campo.id === 'con-telefono') {
        return validarTelefono(campo.value, conLlamar.checked);
    }

    return null;
}

function validarCampoContacto(campo) {
    const error = obtenerErrorContacto(campo);
    mostrarErrorCampo(campo, error);
    return error === null;
}

function limpiarFormularioContacto() {
    formContacto.reset();
    actualizarContadorMensaje();
    mostrarErrorGeneral(errorFormContacto, null);

    const campos = [conNombre, conCorreo, conTelefono, conLlamar, conMotivo, conMensaje];
    for (let i = 0; i < campos.length; i++) {
        campos[i].removeAttribute('data-tocado');
        mostrarErrorCampo(campos[i], null);
    }
}

function manejarBlurContacto(event) {
    const campo = event.target;
    campo.dataset.tocado = 'true';
    const esValido = validarCampoContacto(campo);
    if (!esValido) {
        return;
    }

    const valor = campo.value.trim();
    if (campo.id === 'con-nombre') {
        guardarCookie('contactoNombre', valor, 7);
    } else if (campo.id === 'con-correo') {
        guardarCookie('contactoCorreo', valor, 7);
    } else if (campo.id === 'con-telefono') {
        if (valor !== '') {
            guardarCookie('contactoTelefono', valor, 7);
        } else {
            borrarCookie('contactoTelefono');
        }
    }
}

function manejarInputContacto(event) {
    const campo = event.target;

    if (campo.id === 'con-mensaje') {
        actualizarContadorMensaje();
    }

    if (campo.dataset.tocado === 'true') {
        validarCampoContacto(campo);
    }

    if (campo.id === 'con-llamar') {
        conTelefono.dataset.tocado = 'true';
        validarCampoContacto(conTelefono);
    }
}

async function pintarMensajes() {
    mostrarErrorGeneral(errorMensajes, null);
    renderEstadoCarga(contenedorMensajes, 'Cargando mensajes...');
    try {
        const lista = await obtenerTodos('mensajes');
        const haySesion = obtenerUsuarioActivo() !== null;
        renderMensajes(lista, contenedorMensajes, haySesion);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenedorMensajes, 'No se pudieron cargar los mensajes. Comprueba que la API está encendida.');
    }
}

async function manejarSubmitContacto(event) {
    event.preventDefault();
    mostrarErrorGeneral(errorFormContacto, null);
    mostrarErrorGeneral(avisoFormContacto, null);

    const campos = [conNombre, conCorreo, conTelefono, conLlamar, conMotivo, conMensaje];
    let primerCampoConError = null;

    for (let i = 0; i < campos.length; i++) {
        campos[i].dataset.tocado = 'true';
        const esValido = validarCampoContacto(campos[i]);
        if (!esValido && !primerCampoConError) {
            primerCampoConError = campos[i];
        }
    }

    if (primerCampoConError) {
        primerCampoConError.focus();
        return;
    }

    const datosMensaje = {
        nombre: conNombre.value.trim(),
        correo: conCorreo.value.trim(),
        telefono: conTelefono.value.trim(),
        prefieroLlamada: conLlamar.checked,
        motivo: conMotivo.value,
        mensaje: conMensaje.value.trim(),
        fecha: obtenerFechaHoy()
    };

    const btnEnviar = formContacto.querySelector('button[type="submit"]');
    btnEnviar.disabled = true;

    try {
        await crear('mensajes', datosMensaje);

        limpiarFormularioContacto();
        await pintarMensajes();
        if (obtenerUsuarioActivo() !== null) {
            router.navegar('#/mensajes');
        } else {
            mostrarErrorGeneral(avisoFormContacto, 'Mensaje enviado correctamente.');
        }
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormContacto, 'No se pudo enviar el mensaje. Comprueba que la API está encendida.');
    } finally {
        btnEnviar.disabled = false;
    }
}

async function manejarClicMensajes(event) {
    mostrarErrorGeneral(errorMensajes, null);

    if (!event.target.classList.contains('btn-borrar-mensaje')) {
        return;
    }

    const id = Number(event.target.dataset.id);
    if (confirm('¿Seguro que quieres borrar este mensaje?')) {
        try {
            await borrar('mensajes', id);
            await pintarMensajes();
        } catch (error) {
            console.error(error);
            mostrarErrorGeneral(errorMensajes, 'No se pudo borrar el mensaje. Comprueba que la API está encendida.');
        }
    }
}

function obtenerErrorMoto(campo) {
    if (campo.required) {
        const errorObligatorio = validarObligatorio(campo.value);
        if (errorObligatorio) {
            return errorObligatorio;
        }
    }

    if (campo.id === 'moto-marca' || campo.id === 'moto-modelo' || campo.id === 'moto-aceite') {
        const limites = obtenerLimitesCampo(campo);
        return validarLongitud(campo.value, limites.min, limites.max);
    }

    if (campo.id === 'moto-anio') {
        return validarNumeroEntero(campo.value, 1900, 2026);
    }

    if (campo.id === 'moto-matricula') {
        return validarMatricula(campo.value);
    }

    if (campo.id === 'moto-km') {
        return validarNumeroEntero(campo.value, 0, 999999);
    }

    return null;
}

function validarCampoMoto(campo) {
    const error = obtenerErrorMoto(campo);
    mostrarErrorCampo(campo, error);
    return error === null;
}

function limpiarFormularioMoto() {
    formMoto.reset();
    idMotoEditando = null;
    tituloFormMoto.textContent = 'Añadir nueva moto';
    btnGuardarMoto.textContent = 'Guardar moto';
    mostrarErrorGeneral(errorFormMoto, null);

    const campos = [motoMarca, motoModelo, motoAnio, motoMatricula, motoKm, motoAceite, motoSeguimiento, motoEstado];
    for (let i = 0; i < campos.length; i++) {
        campos[i].removeAttribute('data-tocado');
        mostrarErrorCampo(campos[i], null);
    }
}

function manejarBlurMoto(event) {
    const campo = event.target;
    campo.dataset.tocado = 'true';
    validarCampoMoto(campo);
}

function manejarInputMoto(event) {
    const campo = event.target;
    if (campo.dataset.tocado === 'true') {
        validarCampoMoto(campo);
    }
}

async function manejarSubmitMoto(event) {
    event.preventDefault();
    mostrarErrorGeneral(errorFormMoto, null);

    const campos = [motoMarca, motoModelo, motoAnio, motoMatricula, motoKm, motoAceite, motoSeguimiento, motoEstado];
    let primerCampoConError = null;

    for (let i = 0; i < campos.length; i++) {
        campos[i].dataset.tocado = 'true';
        const esValido = validarCampoMoto(campos[i]);
        if (!esValido && !primerCampoConError) {
            primerCampoConError = campos[i];
        }
    }

    if (primerCampoConError) {
        primerCampoConError.focus();
        return;
    }

    const matriculaLimpia = motoMatricula.value.trim().toUpperCase();
    const matriculaSinEspacios = matriculaLimpia.split(' ').join('');
    const matriculaNormalizada = matriculaSinEspacios.substring(0, 4) + ' ' + matriculaSinEspacios.substring(4);

    const datosMoto = {
        marca: motoMarca.value.trim(),
        modelo: motoModelo.value.trim(),
        anio: Number(motoAnio.value),
        matricula: matriculaNormalizada,
        kmActuales: Number(motoKm.value),
        aceiteRecomendado: motoAceite.value.trim(),
        seguimiento: motoSeguimiento.value,
        estado: motoEstado.value
    };

    btnGuardarMoto.disabled = true;
    try {
        if (idMotoEditando !== null) {
            await actualizar('motos', idMotoEditando, datosMoto);
        } else {
            await crear('motos', datosMoto);
        }
        limpiarFormularioMoto();
        await cargarGaraje();
        router.navegar('#/garaje');
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormMoto, 'No se pudo guardar la moto. Comprueba que la API está encendida.');
    } finally {
        btnGuardarMoto.disabled = false;
    }
}

async function cargarMotoEnFormulario(idMoto) {
    limpiarFormularioMoto();
    try {
        const moto = await obtenerPorId('motos', idMoto);
        idMotoEditando = moto.id;
        tituloFormMoto.textContent = 'Editar moto';
        btnGuardarMoto.textContent = 'Guardar cambios';
        motoMarca.value = moto.marca;
        motoModelo.value = moto.modelo;
        motoAnio.value = moto.anio;
        motoMatricula.value = moto.matricula;
        motoKm.value = moto.kmActuales;
        motoAceite.value = moto.aceiteRecomendado;
        motoSeguimiento.value = moto.seguimiento;
        motoEstado.value = moto.estado;
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormMoto, 'No se pudo cargar la moto para editar. Comprueba que la API está encendida.');
    }
}

function obtenerErrorMantenimiento(campo) {
    if (campo.id === 'mant-notas') {
        if (campo.value.trim() !== '') {
            const limites = obtenerLimitesCampo(campo);
            return validarLongitud(campo.value, limites.min, limites.max);
        }
        return null;
    }

    if (campo.required) {
        const errorObligatorio = validarObligatorio(campo.value);
        if (errorObligatorio) {
            return errorObligatorio;
        }
    }

    if (campo.id === 'mant-titulo') {
        const limites = obtenerLimitesCampo(campo);
        return validarLongitud(campo.value, limites.min, limites.max);
    }

    if (campo.id === 'mant-km') {
        return validarNumeroEntero(campo.value, 0, 999999);
    }

    if (campo.id === 'mant-coste') {
        return validarNumero(campo.value, 0, 99999);
    }

    return null;
}

function validarCampoMantenimiento(campo) {
    const error = obtenerErrorMantenimiento(campo);
    mostrarErrorCampo(campo, error);
    return error === null;
}

function limpiarFormularioMantenimiento() {
    formMantenimiento.reset();
    idMantenimientoEditando = null;
    tituloFormMantenimiento.textContent = 'Añadir mantenimiento';
    btnGuardarMantenimiento.textContent = 'Guardar mantenimiento';
    btnCancelarEdicionMantenimiento.classList.add('oculto');
    mostrarErrorGeneral(errorFormMantenimiento, null);

    const campos = [mantTitulo, mantFecha, mantKm, mantModalidad, mantCoste, mantEstado, mantNotas];
    for (let i = 0; i < campos.length; i++) {
        campos[i].removeAttribute('data-tocado');
        mostrarErrorCampo(campos[i], null);
    }
}

function manejarBlurMantenimiento(event) {
    const campo = event.target;
    campo.dataset.tocado = 'true';
    validarCampoMantenimiento(campo);
}

function manejarInputMantenimiento(event) {
    const campo = event.target;
    if (campo.dataset.tocado === 'true') {
        validarCampoMantenimiento(campo);
    }
}

async function manejarSubmitMantenimiento(event) {
    event.preventDefault();
    mostrarErrorGeneral(errorFormMantenimiento, null);

    const campos = [mantTitulo, mantFecha, mantKm, mantModalidad, mantCoste, mantEstado, mantNotas];
    let primerCampoConError = null;

    for (let i = 0; i < campos.length; i++) {
        campos[i].dataset.tocado = 'true';
        const esValido = validarCampoMantenimiento(campos[i]);
        if (!esValido && !primerCampoConError) {
            primerCampoConError = campos[i];
        }
    }

    if (primerCampoConError) {
        primerCampoConError.focus();
        return;
    }

    const datosMantenimiento = {
        motoId: Number(idMotoDetalleActual),
        titulo: mantTitulo.value.trim(),
        fecha: mantFecha.value,
        km: Number(mantKm.value),
        modalidad: mantModalidad.value,
        coste: Number(mantCoste.value),
        estado: mantEstado.value,
        notas: mantNotas.value.trim()
    };

    btnGuardarMantenimiento.disabled = true;
    try {
        if (idMantenimientoEditando !== null) {
            await actualizar('mantenimientos', idMantenimientoEditando, datosMantenimiento);
        } else {
            await crear('mantenimientos', datosMantenimiento);
        }
        limpiarFormularioMantenimiento();
        await mostrarDetalle(idMotoDetalleActual);
        await cargarGaraje();
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormMantenimiento, 'No se pudo guardar el mantenimiento. Comprueba que la API está encendida.');
    } finally {
        btnGuardarMantenimiento.disabled = false;
    }
}

async function cargarMantenimientoEnFormulario(idMantenimiento) {
    try {
        const mantenimiento = await obtenerPorId('mantenimientos', idMantenimiento);
        limpiarFormularioMantenimiento();
        idMantenimientoEditando = mantenimiento.id;
        tituloFormMantenimiento.textContent = 'Editar mantenimiento';
        btnGuardarMantenimiento.textContent = 'Guardar cambios';
        btnCancelarEdicionMantenimiento.classList.remove('oculto');
        mantTitulo.value = mantenimiento.titulo;
        mantFecha.value = mantenimiento.fecha;
        mantKm.value = mantenimiento.km;
        mantModalidad.value = mantenimiento.modalidad;
        mantCoste.value = mantenimiento.coste;
        mantEstado.value = mantenimiento.estado;
        mantNotas.value = mantenimiento.notas;
        mantTitulo.focus();
    } catch (error) {
        console.error(error);
        mostrarErrorGeneral(errorFormMantenimiento, 'No se pudo cargar el mantenimiento para editar.');
    }
}

function construirConsultaMotos() {
    const filtros = [];
    const texto = buscadorMotos.value.trim();
    const estado = filtroEstado.value;
    const orden = ordenMotos.value;

    if (texto !== '') {
        filtros.push('q=' + encodeURIComponent(texto));
    }
    if (estado !== '') {
        filtros.push('estado=' + encodeURIComponent(estado));
    }
    if (orden !== '') {
        const partes = orden.split('-');
        filtros.push('_sort=' + partes[0]);
        filtros.push('_order=' + partes[1]);
    }
    return filtros.join('&');
}

async function cargarMotosFiltradas() {
    renderEstadoCarga(contenedorMotos, 'Cargando motos...');
    try {
        const consulta = construirConsultaMotos();
        const listaMotos = await obtenerTodos('motos', consulta);
        const listaMantenimientos = await obtenerTodos('mantenimientos');

        const pendientesPorMoto = {};
        for (let i = 0; i < listaMotos.length; i++) {
            const idMoto = listaMotos[i].id;
            pendientesPorMoto[idMoto] = contarPendientesMoto(idMoto, listaMantenimientos);
        }
        renderListadoMotos(listaMotos, contenedorMotos, pendientesPorMoto);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenedorMotos, 'No se pudo conectar con el servidor. Comprueba que la API está encendida.');
    }
}

async function cargarGaraje() {
    renderEstadoCarga(contenedorAlertas, 'Cargando alertas...');
    await cargarMotosFiltradas();

    try {
        const listaMotos = await obtenerTodos('motos');
        const listaMantenimientos = await obtenerTodos('mantenimientos');
        renderAlertas(listaMantenimientos, listaMotos, contenedorAlertas);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenedorAlertas, 'No se pudieron cargar las alertas.');
    }
}

async function cargarAyuda() {
    if (!contenidoAyuda) {
        return;
    }
    renderEstadoCarga(contenidoAyuda, 'Cargando guía...');
    try {
        const respuesta = await fetch('./ayuda.txt');
        if (!respuesta.ok) {
            throw new Error('Error ' + respuesta.status + ' al cargar ayuda.txt');
        }
        const texto = await respuesta.text();
        renderTextoAyuda(texto, contenidoAyuda);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenidoAyuda, 'No se pudo cargar el archivo de ayuda.');
    }
}

async function cargarTalleres() {
    renderEstadoCarga(contenedorTalleres, 'Cargando talleres...');
    try {
        let consulta = '';
        const zona = filtroZonaTalleres.value;
        if (zona !== '') {
            consulta = 'zona=' + encodeURIComponent(zona);
        }
        const listaTalleres = await obtenerTodos('talleres', consulta);
        renderTalleres(listaTalleres, contenedorTalleres);
    } catch (error) {
        console.error(error);
        renderEstadoError(contenedorTalleres, 'No se pudieron cargar los talleres. Comprueba que la API está encendida.');
    }
}

function registrarEventosFormularios() {
    const camposLogin = [loginNombre, loginCorreo];
    for (let i = 0; i < camposLogin.length; i++) {
        camposLogin[i].addEventListener('blur', manejarBlurLogin);
        camposLogin[i].addEventListener('input', manejarInputLogin);
    }
    formLogin.addEventListener('submit', manejarSubmitLogin);

    const camposRegistro = [regNombre, regCorreo, regPassword, regRepetir, regFecha, regCondiciones];
    for (let i = 0; i < camposRegistro.length; i++) {
        camposRegistro[i].addEventListener('blur', manejarBlurRegistro);
        camposRegistro[i].addEventListener('input', manejarInputRegistro);
    }
    formRegistro.addEventListener('submit', manejarSubmitRegistro);

    const camposContacto = [conNombre, conCorreo, conTelefono, conLlamar, conMotivo, conMensaje];
    for (let i = 0; i < camposContacto.length; i++) {
        camposContacto[i].addEventListener('blur', manejarBlurContacto);
        camposContacto[i].addEventListener('input', manejarInputContacto);
    }
    formContacto.addEventListener('submit', manejarSubmitContacto);

    const camposMoto = [motoMarca, motoModelo, motoAnio, motoMatricula, motoKm, motoAceite, motoSeguimiento, motoEstado];
    for (let i = 0; i < camposMoto.length; i++) {
        camposMoto[i].addEventListener('blur', manejarBlurMoto);
        camposMoto[i].addEventListener('input', manejarInputMoto);
    }
    formMoto.addEventListener('submit', manejarSubmitMoto);

    const camposMantenimiento = [mantTitulo, mantFecha, mantKm, mantModalidad, mantCoste, mantEstado, mantNotas];
    for (let i = 0; i < camposMantenimiento.length; i++) {
        camposMantenimiento[i].addEventListener('blur', manejarBlurMantenimiento);
        camposMantenimiento[i].addEventListener('input', manejarInputMantenimiento);
    }
    formMantenimiento.addEventListener('submit', manejarSubmitMantenimiento);
}

function configurarRouter() {
    router.registrar('#/garaje', 'vista-listado', false, null);
    router.registrar('#/talleres', 'vista-talleres', false, function () {
        cargarTalleres();
    });
    router.registrar('#/guia', 'vista-guia', false, null);
    router.registrar('#/login', 'vista-login', false, null);
    router.registrar('#/registro', 'vista-registro', false, null);
    router.registrar('#/usuarios', 'vista-usuarios', true, null);
    router.registrar('#/contacto', 'vista-contacto', false, null);
    router.registrar('#/mensajes', 'vista-mensajes', true, null);
    router.registrar('#/anadir-moto', 'vista-anadir', true, function () {
        limpiarFormularioMoto();
    });
    router.registrar('#/editar-moto/:id', 'vista-anadir', true, function (parametros) {
        cargarMotoEnFormulario(parametros.id);
    });
    router.registrar('#/moto/:id', 'vista-detalle', false, function (parametros) {
        mostrarDetalle(parametros.id);
    });

    router.establecerAlResolver(function (ruta) {
        const vistaMenu = obtenerVistaMenu(ruta.idVista);
        const contenedorMenu = document.querySelector('.nav-links');
        resaltarEnlaceActivo(contenedorMenu, vistaMenu);
    });
}

async function iniciarApp() {
    if (!contenedorMotos || !contenedorAlertas) {
        return;
    }

    const contenedorMenu = document.querySelector('.nav-links');
    renderMenu(enlacesMenu, contenedorMenu, 'vista-listado');
    actualizarInterfazSesion();

    estadoSesion.addEventListener('click', async function (event) {
        if (event.target.id === 'btn-cerrar-sesion') {
            cerrarSesion();
            actualizarInterfazSesion();
            await pintarUsuarios();
            await pintarMensajes();

            const rutaActual = router.obtenerRutaActual();
            if (rutaActual && rutaActual.requiereSesion) {
                router.navegar('#/login');
            } else if (rutaActual && rutaActual.idVista === 'vista-detalle') {
                router.resolver();
            }
        }
    });

    buscadorMotos.addEventListener('input', cargarMotosFiltradas);
    filtroEstado.addEventListener('change', cargarMotosFiltradas);
    ordenMotos.addEventListener('change', cargarMotosFiltradas);
    filtroZonaTalleres.addEventListener('change', cargarTalleres);

    contenedorMotos.addEventListener('click', manejarClicMotos);
    vistaDetalle.addEventListener('click', manejarClicDetalle);
    document.addEventListener('click', manejarClicRuta);

    cargarContactoDesdeCookie();
    actualizarContadorMensaje();
    registrarEventosFormularios();

    btnCancelarEdicion.addEventListener('click', limpiarFormularioRegistro);
    btnCancelarEdicionMantenimiento.addEventListener('click', limpiarFormularioMantenimiento);
    contenedorUsuarios.addEventListener('click', manejarClicUsuarios);
    contenedorMensajes.addEventListener('click', manejarClicMensajes);

    configurarRouter();
    router.iniciar();

    await cargarGaraje();
    await pintarUsuarios();
    await pintarMensajes();
    await cargarAyuda();
}

iniciarApp();
