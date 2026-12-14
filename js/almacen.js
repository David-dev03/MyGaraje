const URL_API = 'http://localhost:3000';

export async function obtenerTodos(coleccion, consulta) {
    let url = URL_API + '/' + coleccion;
    if (consulta && consulta !== '') {
        url = url + '?' + consulta;
    }

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al obtener ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}

export async function obtenerPorId(coleccion, id) {
    const respuesta = await fetch(URL_API + '/' + coleccion + '/' + id);
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al obtener de ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}

export async function crear(coleccion, dato) {
    const respuesta = await fetch(URL_API + '/' + coleccion, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dato)
    });
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al crear en ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}

export async function actualizar(coleccion, id, dato) {
    const respuesta = await fetch(URL_API + '/' + coleccion + '/' + id, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dato)
    });
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al actualizar en ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}

export async function borrar(coleccion, id) {
    const respuesta = await fetch(URL_API + '/' + coleccion + '/' + id, {
        method: 'DELETE'
    });
    if (!respuesta.ok) {
        throw new Error('Error ' + respuesta.status + ' al borrar en ' + coleccion);
    }
    const datos = await respuesta.json();
    return datos;
}
