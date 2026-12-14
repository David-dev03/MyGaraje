export class Router {
    constructor(comprobarSesion) {
        this.rutas = [];
        this.alResolver = null;
        this.rutaActual = null;
        this.comprobarSesion = comprobarSesion;
    }

    registrar(patron, idVista, requiereSesion, accion) {
        const ruta = {
            patron: patron,
            idVista: idVista,
            requiereSesion: requiereSesion,
            accion: accion
        };
        this.rutas.push(ruta);
    }

    establecerAlResolver(funcion) {
        this.alResolver = funcion;
    }

    obtenerRutaActual() {
        return this.rutaActual;
    }

    obtenerHash() {
        return window.location.hash;
    }

    obtenerPartes(ruta) {
        let texto = ruta;
        if (texto === '') {
            return [];
        }
        if (texto.charAt(0) === '#') {
            texto = texto.substring(1);
        }
        if (texto.charAt(0) === '/') {
            texto = texto.substring(1);
        }
        if (texto === '') {
            return [];
        }
        return texto.split('/');
    }

    buscarRuta(hash) {
        const partesHash = this.obtenerPartes(hash);

        for (let i = 0; i < this.rutas.length; i++) {
            const ruta = this.rutas[i];
            const partesPatron = this.obtenerPartes(ruta.patron);

            if (partesPatron.length !== partesHash.length) {
                continue;
            }

            let coincide = true;
            const parametros = {};

            for (let j = 0; j < partesPatron.length; j++) {
                const partePatron = partesPatron[j];
                const parteHash = partesHash[j];

                if (partePatron.charAt(0) === ':') {
                    const nombreParametro = partePatron.substring(1);
                    parametros[nombreParametro] = parteHash;
                } else {
                    if (partePatron !== parteHash) {
                        coincide = false;
                    }
                }
            }

            if (coincide) {
                return {
                    ruta: ruta,
                    parametros: parametros
                };
            }
        }

        return null;
    }

    navegar(hash) {
        window.location.hash = hash;
    }

    resolver() {
        const hash = this.obtenerHash();

        if (hash === '' || hash === '#' || hash === '#/') {
            this.navegar('#/garaje');
            return;
        }

        const resultado = this.buscarRuta(hash);

        if (resultado === null) {
            this.navegar('#/garaje');
            return;
        }

        const ruta = resultado.ruta;
        const parametros = resultado.parametros;

        if (ruta.requiereSesion) {
            let haySesion = false;
            if (this.comprobarSesion) {
                haySesion = this.comprobarSesion();
            }
            if (!haySesion) {
                this.navegar('#/login');
                return;
            }
        }

        this.rutaActual = ruta;
        this.mostrarVista(ruta.idVista);

        if (this.alResolver) {
            this.alResolver(ruta, parametros);
        }

        if (ruta.accion) {
            ruta.accion(parametros);
        }
    }

    mostrarVista(idVista) {
        const vistas = document.querySelectorAll('.vista');
        for (let i = 0; i < vistas.length; i++) {
            vistas[i].classList.add('oculto');
        }

        const vistaElegida = document.querySelector('#' + idVista);
        if (vistaElegida) {
            vistaElegida.classList.remove('oculto');
        }

        window.scrollTo(0, 0);
    }

    iniciar() {
        const self = this;
        window.addEventListener('hashchange', function () {
            self.resolver();
        });
        this.resolver();
    }
}
