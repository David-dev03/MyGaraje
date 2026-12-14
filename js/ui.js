function obtenerClaseEstado(estado) {
    if (estado === 'Al día' || estado === 'Completado') {
        return 'badge-ok';
    }
    if (estado === 'Revisión próxima' || estado === 'Pendiente') {
        return 'badge-aviso';
    }
    return 'badge-urgente';
}

export function formatearNombreMoto(moto) {
    if (!moto) {
        return 'Moto';
    }
    return moto.marca + ' ' + moto.modelo;
}

export function renderListadoMotos(listaMotos, contenedor, pendientesPorMoto) {
    if (listaMotos.length === 0) {
        contenedor.innerHTML = '<p class="estado-vacio">No hay motos que mostrar.</p>';
        return;
    }

    let html = '';

    for (let i = 0; i < listaMotos.length; i++) {
        const moto = listaMotos[i];
        const claseEstado = obtenerClaseEstado(moto.estado);
        const nombreVisible = formatearNombreMoto(moto);
        let totalPendientes = 0;

        if (pendientesPorMoto && pendientesPorMoto[moto.id] !== undefined) {
            totalPendientes = pendientesPorMoto[moto.id];
        }

        html += '<article class="tarjeta-moto">';
        html += '  <div class="tarjeta-img-placeholder">';
        html += '    <span>' + nombreVisible + '</span>';
        html += '  </div>';
        html += '  <div class="tarjeta-info">';
        html += '    <h2>' + nombreVisible + '</h2>';
        html += '    <p class="tarjeta-subtitulo">' + moto.kmActuales + ' km · Año ' + moto.anio + '</p>';
        html += '    <p class="tarjeta-pendientes">Mantenimientos pendientes: ' + totalPendientes + '</p>';
        html += '    <span class="badge-estado ' + claseEstado + '">' + moto.estado + '</span>';
        html += '  </div>';
        html += '  <button type="button" class="btn-primario btn-ancho btn-ver-moto" data-id="' + moto.id + '">';
        html += '    Ver mantenimientos';
        html += '  </button>';
        html += '</article>';
    }

    contenedor.innerHTML = html;
}

export function renderAlertas(listaMantenimientos, listaMotos, contenedor) {
    let html = '';

    for (let i = 0; i < listaMantenimientos.length; i++) {
        const alerta = listaMantenimientos[i];

        if (alerta.estado === 'Pendiente') {
            let motoEncontrada = null;
            for (let j = 0; j < listaMotos.length; j++) {
                if (Number(listaMotos[j].id) === Number(alerta.motoId)) {
                    motoEncontrada = listaMotos[j];
                }
            }

            let nombreMoto = 'Moto no encontrada (ID ' + alerta.motoId + ')';
            if (motoEncontrada) {
                nombreMoto = formatearNombreMoto(motoEncontrada);
            }

            html += '<div class="item-alerta">';
            html += '  <span><strong>' + nombreMoto + ':</strong> ' + alerta.titulo + ' (' + alerta.km + ' km)</span>';
            html += '  <span class="badge-estado badge-aviso">' + alerta.modalidad + '</span>';
            html += '</div>';
        }
    }

    if (html === '') {
        contenedor.innerHTML = '<p>No tienes alertas pendientes ahora mismo.</p>';
    } else {
        contenedor.innerHTML = html;
    }
}

export function renderDetalleMoto(moto, mantenimientosMoto, contenedor, haySesion) {
    let htmlMantenimientos = '';
    const nombreVisible = formatearNombreMoto(moto);

    if (mantenimientosMoto.length === 0) {
        htmlMantenimientos = '<p>Esta moto aún no tiene mantenimientos registrados.</p>';
    } else {
        for (let i = 0; i < mantenimientosMoto.length; i++) {
            const m = mantenimientosMoto[i];
            const claseEstado = obtenerClaseEstado(m.estado);

            htmlMantenimientos += '<article class="item-mantenimiento">';
            htmlMantenimientos += '  <div class="mantenimiento-cabecera">';
            htmlMantenimientos += '    <h3>' + m.titulo + '</h3>';
            htmlMantenimientos += '    <span class="badge-estado ' + claseEstado + '">' + m.estado + '</span>';
            htmlMantenimientos += '  </div>';
            htmlMantenimientos += '  <div class="mantenimiento-datos">';
            htmlMantenimientos += '    <div class="dato-caja">';
            htmlMantenimientos += '      <span class="dato-etiqueta">Fecha</span>';
            htmlMantenimientos += '      <span class="dato-valor">' + m.fecha + '</span>';
            htmlMantenimientos += '    </div>';
            htmlMantenimientos += '    <div class="dato-caja">';
            htmlMantenimientos += '      <span class="dato-etiqueta">Kilómetros</span>';
            htmlMantenimientos += '      <span class="dato-valor">' + m.km + ' km</span>';
            htmlMantenimientos += '    </div>';
            htmlMantenimientos += '    <div class="dato-caja">';
            htmlMantenimientos += '      <span class="dato-etiqueta">Modalidad</span>';
            htmlMantenimientos += '      <span class="dato-valor">' + m.modalidad + '</span>';
            htmlMantenimientos += '    </div>';
            htmlMantenimientos += '    <div class="dato-caja">';
            htmlMantenimientos += '      <span class="dato-etiqueta">Coste</span>';
            htmlMantenimientos += '      <span class="dato-valor">' + m.coste + ' €</span>';
            htmlMantenimientos += '    </div>';
            htmlMantenimientos += '  </div>';
            htmlMantenimientos += '  <p class="mantenimiento-notas">' + m.notas + '</p>';
            if (haySesion) {
                htmlMantenimientos += '  <div class="acciones-form">';
                if (m.estado === 'Pendiente') {
                    htmlMantenimientos += '    <button type="button" class="btn-primario btn-completar-mantenimiento" data-id="' + m.id + '">Marcar como completado</button>';
                }
                htmlMantenimientos += '    <button type="button" class="btn-secundario btn-editar-mantenimiento" data-id="' + m.id + '">Editar</button>';
                htmlMantenimientos += '    <button type="button" class="btn-secundario btn-borrar-mantenimiento" data-id="' + m.id + '">Borrar</button>';
                htmlMantenimientos += '  </div>';
            }
            htmlMantenimientos += '</article>';
        }
    }

    let htmlAccionesMoto = '';
    if (haySesion) {
        htmlAccionesMoto += '<div class="acciones-form">';
        htmlAccionesMoto += '  <button type="button" class="btn-primario" data-ruta="#/editar-moto/' + moto.id + '">Editar moto</button>';
        htmlAccionesMoto += '  <button type="button" class="btn-secundario btn-borrar-moto" data-id="' + moto.id + '">Borrar moto</button>';
        htmlAccionesMoto += '</div>';
    }

    let html = '';
    html += '<button type="button" class="btn-secundario" data-ruta="#/garaje">← Volver a Mis motos</button>';
    html += '<div class="panel-detalle">';
    html += '  <div class="detalle-cabecera">';
    html += '    <div class="detalle-img-placeholder">';
    html += '      <span>' + nombreVisible + '</span>';
    html += '    </div>';
    html += '    <div class="detalle-datos">';
    html += '      <h1>' + nombreVisible + ' (' + moto.anio + ')</h1>';
    html += '      <span class="badge-estado ' + obtenerClaseEstado(moto.estado) + '">' + moto.estado + '</span>';
    html += '      <p><strong>Matrícula:</strong> ' + moto.matricula + '</p>';
    html += '      <p><strong>Kilómetros actuales:</strong> ' + moto.kmActuales + ' km</p>';
    html += '      <p><strong>Aceite recomendado:</strong> ' + moto.aceiteRecomendado + '</p>';
    html += '      <p><strong>Tipo de seguimiento:</strong> ' + moto.seguimiento + '</p>';
    html += htmlAccionesMoto;
    html += '    </div>';
    html += '  </div>';
    html += '  <p id="error-detalle-moto" class="estado-error oculto" role="alert"></p>';
    html += '  <div class="lista-mantenimientos">';
    html += '    <h2>Historial y revisiones pendientes</h2>';
    html += htmlMantenimientos;
    html += '  </div>';
    html += '</div>';

    contenedor.innerHTML = html;
}

export function renderUsuarios(listaUsuarios, contenedor, idUsuarioActivo, haySesion) {
    if (listaUsuarios.length === 0) {
        contenedor.innerHTML = '<p class="estado-vacio">No hay usuarios registrados todavía.</p>';
        return;
    }

    let html = '';
    for (let i = 0; i < listaUsuarios.length; i++) {
        const u = listaUsuarios[i];
        let etiquetaActivo = '';
        if (u.id === idUsuarioActivo) {
            etiquetaActivo = '<span class="badge-estado badge-ok">Sesión activa</span>';
        }

        let botonBorrar = '';
        if (haySesion) {
            botonBorrar = '<button type="button" class="btn-secundario btn-borrar-usuario" data-id="' + u.id + '">Borrar</button>';
        }

        html += '<article class="item-mantenimiento">';
        html += '  <div class="mantenimiento-cabecera">';
        html += '    <h3>' + u.nombre + ' ' + etiquetaActivo + '</h3>';
        html += '    <div class="acciones-tarjeta">';
        html += '      <button type="button" class="btn-secundario btn-editar-usuario" data-id="' + u.id + '">Editar</button>';
        html += botonBorrar;
        html += '    </div>';
        html += '  </div>';
        html += '  <p><strong>Correo:</strong> ' + u.correo + '</p>';
        html += '  <p><strong>Fecha de nacimiento:</strong> ' + u.fechaNacimiento + '</p>';
        html += '</article>';
    }

    contenedor.innerHTML = html;
}

export function renderMensajes(listaMensajes, contenedor, haySesion) {
    if (listaMensajes.length === 0) {
        contenedor.innerHTML = '<p class="estado-vacio">Todavía no has enviado ningún mensaje.</p>';
        return;
    }

    let html = '';
    for (let i = 0; i < listaMensajes.length; i++) {
        const m = listaMensajes[i];
        let textoTelefono = 'No indicado';
        if (m.telefono !== '') {
            textoTelefono = m.telefono;
        }

        let etiquetaLlamada = '';
        if (m.prefieroLlamada) {
            etiquetaLlamada = '<span class="badge-estado badge-aviso">Prefiere llamada</span>';
        }

        let botonBorrar = '';
        if (haySesion) {
            botonBorrar = '<button type="button" class="btn-secundario btn-borrar-mensaje" data-id="' + m.id + '">Borrar</button>';
        }

        html += '<article class="item-mantenimiento">';
        html += '  <div class="mantenimiento-cabecera">';
        html += '    <h3>' + m.motivo + ' ' + etiquetaLlamada + '</h3>';
        html += botonBorrar;
        html += '  </div>';
        html += '  <p><strong>De:</strong> ' + m.nombre + ' (' + m.correo + ')</p>';
        html += '  <p><strong>Teléfono:</strong> ' + textoTelefono + ' · <strong>Fecha:</strong> ' + m.fecha + '</p>';
        html += '  <p class="mantenimiento-notas">' + m.mensaje + '</p>';
        html += '</article>';
    }

    contenedor.innerHTML = html;
}

export function renderTalleres(listaTalleres, contenedor) {
    if (listaTalleres.length === 0) {
        contenedor.innerHTML = '<p class="estado-vacio">No hay talleres para esa zona.</p>';
        return;
    }

    let html = '';

    for (let i = 0; i < listaTalleres.length; i++) {
        const taller = listaTalleres[i];

        html += '<article class="tarjeta-taller">';
        html += '  <h2>' + taller.nombre + '</h2>';
        html += '  <p><strong>Zona:</strong> ' + taller.zona + '</p>';
        html += '  <p><strong>Dirección:</strong> ' + taller.direccion + '</p>';
        html += '  <p><strong>Teléfono:</strong> ' + taller.telefono + '</p>';
        html += '  <p><strong>Especialidad:</strong> ' + taller.especialidad + '</p>';
        html += '  <a class="btn-primario btn-ancho" href="' + taller.mapaUrl + '" target="_blank" rel="noopener noreferrer">Cómo llegar</a>';
        html += '</article>';
    }

    contenedor.innerHTML = html;
}

export function renderMenu(listaEnlaces, contenedor, vistaActiva) {
    contenedor.innerHTML = '';
    const enlacesCreados = [];

    for (let i = 0; i < listaEnlaces.length; i++) {
        const item = listaEnlaces[i];
        const li = document.createElement('li');
        const enlace = document.createElement('a');

        enlace.href = item.href;
        enlace.textContent = item.texto;
        enlace.setAttribute('data-vista', item.vista);
        enlace.setAttribute('data-ruta', item.href);

        if (item.vista === vistaActiva) {
            enlace.className = 'activo';
        }

        li.appendChild(enlace);
        contenedor.appendChild(li);
        enlacesCreados.push(enlace);
    }

    return enlacesCreados;
}

export function resaltarEnlaceActivo(contenedor, vistaActiva) {
    const enlaces = contenedor.querySelectorAll('a');
    let enlaceMarcado = null;

    for (let i = 0; i < enlaces.length; i++) {
        enlaces[i].classList.remove('activo');
        if (enlaces[i].dataset.vista === vistaActiva) {
            enlaces[i].classList.add('activo');
            enlaceMarcado = enlaces[i];
        }
    }

    return enlaceMarcado;
}

export function renderEstadoCarga(contenedor, texto) {
    let mensaje = texto;
    if (!mensaje) {
        mensaje = 'Cargando...';
    }
    contenedor.innerHTML = '<p class="estado-carga">' + mensaje + '</p>';
}

export function renderEstadoError(contenedor, mensaje) {
    contenedor.innerHTML = '<p class="estado-error" role="alert">' + mensaje + '</p>';
}

export function renderTextoAyuda(texto, contenedor) {
    const pre = document.createElement('pre');
    pre.className = 'texto-ayuda';
    pre.textContent = texto;
    contenedor.innerHTML = '';
    contenedor.appendChild(pre);
}

export function renderEstadoSesion(usuario, contenedor) {
    if (usuario) {
        let html = '';
        html += '<span>Hola, <strong>' + usuario.nombre + '</strong></span>';
        html += '<button type="button" id="btn-cerrar-sesion" class="btn-secundario">Cerrar sesión</button>';
        contenedor.innerHTML = html;
    } else {
        contenedor.innerHTML = '<button type="button" class="btn-secundario" data-ruta="#/login">Iniciar sesión</button>';
    }
}
