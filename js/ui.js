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

    html += `
      <article class="tarjeta-moto">
        <div class="tarjeta-img-placeholder">
          <span>${nombreVisible}</span>
        </div>
        <div class="tarjeta-info">
          <h2>${nombreVisible}</h2>
          <p class="tarjeta-subtitulo">${moto.kmActuales.toLocaleString('es-ES')} km · Año ${moto.anio}</p>
          <p class="tarjeta-pendientes">Mantenimientos pendientes: ${totalPendientes}</p>
          <span class="badge-estado ${claseEstado}">${moto.estado}</span>
        </div>
        <button type="button" class="btn-primario btn-ancho btn-ver-moto" data-id="${moto.id}">
          Ver mantenimientos
        </button>
      </article>
    `;
  }

  contenedor.innerHTML = html;
}

export function renderAlertas(listaMantenimientos, listaMotos, contenedor) {
  let html = '';

  for (let i = 0; i < listaMantenimientos.length; i++) {
    const alerta = listaMantenimientos[i];

    if (alerta.estado === 'Pendiente') {
      const motoEncontrada = listaMotos.find(function (m) {
        return m.id === Number(alerta.motoId);
      });

      let nombreMoto;
      if (motoEncontrada) {
        nombreMoto = formatearNombreMoto(motoEncontrada);
      } else {
        nombreMoto = 'Moto no encontrada (ID ' + alerta.motoId + ')';
      }

      html += `
        <div class="item-alerta">
          <span><strong>${nombreMoto}:</strong> ${alerta.titulo} (${alerta.km.toLocaleString('es-ES')} km)</span>
          <span class="badge-estado badge-aviso">${alerta.modalidad}</span>
        </div>
      `;
    }
  }

  if (html === '') {
    contenedor.innerHTML = '<p>No tienes alertas pendientes ahora mismo.</p>';
  } else {
    contenedor.innerHTML = html;
  }
}

export function renderDetalleMoto(moto, mantenimientosMoto, contenedor) {
  let htmlMantenimientos = '';
  const nombreVisible = formatearNombreMoto(moto);

  if (mantenimientosMoto.length === 0) {
    htmlMantenimientos = '<p>Esta moto aún no tiene mantenimientos registrados.</p>';
  } else {
    for (let i = 0; i < mantenimientosMoto.length; i++) {
      const m = mantenimientosMoto[i];
      const claseEstado = obtenerClaseEstado(m.estado);

      htmlMantenimientos += `
        <article class="item-mantenimiento">
          <div class="mantenimiento-cabecera">
            <h3>${m.titulo}</h3>
            <span class="badge-estado ${claseEstado}">${m.estado}</span>
          </div>
          <div class="mantenimiento-datos">
            <div class="dato-caja">
              <span class="dato-etiqueta">Fecha</span>
              <span class="dato-valor">${m.fecha}</span>
            </div>
            <div class="dato-caja">
              <span class="dato-etiqueta">Kilómetros</span>
              <span class="dato-valor">${m.km.toLocaleString('es-ES')} km</span>
            </div>
            <div class="dato-caja">
              <span class="dato-etiqueta">Modalidad</span>
              <span class="dato-valor">${m.modalidad}</span>
            </div>
            <div class="dato-caja">
              <span class="dato-etiqueta">Coste</span>
              <span class="dato-valor">${m.coste} €</span>
            </div>
          </div>
          <p class="mantenimiento-notas">${m.notas}</p>
        </article>
      `;
    }
  }

  contenedor.innerHTML = `
    <button type="button" id="btn-volver" class="btn-secundario">← Volver a Mis motos</button>
    <div class="panel-detalle">
      <div class="detalle-cabecera">
        <div class="detalle-img-placeholder">
          <span>${nombreVisible}</span>
        </div>
        <div class="detalle-datos">
          <h1>${nombreVisible} (${moto.anio})</h1>
          <span class="badge-estado ${obtenerClaseEstado(moto.estado)}">${moto.estado}</span>
          <p><strong>Matrícula:</strong> ${moto.matricula}</p>
          <p><strong>Kilómetros actuales:</strong> ${moto.kmActuales.toLocaleString('es-ES')} km</p>
          <p><strong>Aceite recomendado:</strong> ${moto.aceiteRecomendado}</p>
          <p><strong>Tipo de seguimiento:</strong> ${moto.seguimiento}</p>
        </div>
      </div>

      <div class="lista-mantenimientos">
        <h2>Historial y revisiones pendientes</h2>
        ${htmlMantenimientos}
      </div>
    </div>
  `;
}

export function renderUsuarios(listaUsuarios, contenedor, idUsuarioActivo, haySesion) {
  if (listaUsuarios.length === 0) {
    contenedor.innerHTML = '<p class="estado-vacio">No hay usuarios registrados todavía.</p>';
    return;
  }

  let html = '';
  for (let i = 0; i < listaUsuarios.length; i++) {
    const u = listaUsuarios[i];
    const esActivo = u.id === idUsuarioActivo;
    let etiquetaActivo = '';
    if (esActivo) {
      etiquetaActivo = '<span class="badge-estado badge-ok">Sesión activa</span>';
    }

    let botonBorrar = '';
    if (haySesion) {
      botonBorrar = `<button type="button" class="btn-secundario btn-borrar-usuario" data-id="${u.id}">Borrar</button>`;
    }

    html += `
      <article class="item-mantenimiento">
        <div class="mantenimiento-cabecera">
          <h3>${u.nombre} ${etiquetaActivo}</h3>
          <div class="acciones-tarjeta">
            <button type="button" class="btn-secundario btn-editar-usuario" data-id="${u.id}">Editar</button>
            ${botonBorrar}
          </div>
        </div>
        <p><strong>Correo:</strong> ${u.correo}</p>
        <p><strong>Fecha de nacimiento:</strong> ${u.fechaNacimiento}</p>
      </article>
    `;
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
      botonBorrar = `<button type="button" class="btn-secundario btn-borrar-mensaje" data-id="${m.id}">Borrar</button>`;
    }

    html += `
      <article class="item-mantenimiento">
        <div class="mantenimiento-cabecera">
          <h3>${m.motivo} ${etiquetaLlamada}</h3>
          ${botonBorrar}
        </div>
        <p><strong>De:</strong> ${m.nombre} (${m.correo})</p>
        <p><strong>Teléfono:</strong> ${textoTelefono} · <strong>Fecha:</strong> ${m.fecha}</p>
        <p class="mantenimiento-notas">${m.mensaje}</p>
      </article>
    `;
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

export function renderEstadoCarga(contenedor, texto = 'Cargando...') {
  contenedor.innerHTML = `<p class="estado-carga">${texto}</p>`;
}

export function renderEstadoError(contenedor, mensaje) {
  contenedor.innerHTML = `<p class="estado-error" role="alert">${mensaje}</p>`;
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
    contenedor.innerHTML = `
      <span>Hola, <strong>${usuario.nombre}</strong></span>
      <button type="button" id="btn-cerrar-sesion" class="btn-secundario">Cerrar sesión</button>
    `;
  } else {
    contenedor.innerHTML = `
      <button type="button" class="btn-secundario" data-vista="vista-login">Iniciar sesión</button>
    `;
  }
}
