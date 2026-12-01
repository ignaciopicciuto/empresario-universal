// ========================================
// IMPERIO ECONÓMICO
// SISTEMA COMPLETO
// ========================================


// ========================================
// 1. VARIABLES PRINCIPALES
// ========================================

let dinero = 100;
let dineroAcumulado = 100;

let ingresosPorSegundo = 0;
let ingresosBrutosPorSegundo = 0;
let gastosOperativosPorSegundo = 0;

let nivel = 1;
let experiencia = 0;
let experienciaNecesaria = 100;

let multiplicadorGeneral = 1;


// ========================================
// 2. SISTEMA DE RENACIMIENTO
// ========================================

let renacimientos = 0;

const costoBaseRenacimiento = 500000;

let multiplicadorRenacimiento = 1;


// ========================================
// 3. TIPOS DE EMPLEADOS
// ========================================

const tiposEmpleados = [
    {
        nombre: "👷 Ayudante",
        precio: 100,
        sueldo: 0.10,
        bonificacion: 0.10
    },
    {
        nombre: "🔧 Operario",
        precio: 500,
        sueldo: 0.30,
        bonificacion: 0.20
    },
    {
        nombre: "⭐ Especialista",
        precio: 2500,
        sueldo: 1,
        bonificacion: 0.35
    },
    {
        nombre: "👔 Supervisor",
        precio: 10000,
        sueldo: 3,
        bonificacion: 0.50
    }
];


// ========================================
// 4. TIPOS DE GERENTES
// ========================================

const tiposGerentes = [
    {
        nombre: "👔 Gerente junior",
        precio: 5000,
        sueldo: 2,
        bonificacion: 0.25
    },
    {
        nombre: "💼 Gerente ejecutivo",
        precio: 25000,
        sueldo: 8,
        bonificacion: 0.50
    },
    {
        nombre: "🏆 Director general",
        precio: 100000,
        sueldo: 25,
        bonificacion: 1
    }
];


// ========================================
// 5. CREACIÓN DE NEGOCIOS
// ========================================

function crearNegocio(nombre, descripcion, precio, ingreso, nivelNecesario, mejoraNombre) {

    return {
        nombre,
        descripcion,
        precio,
        precioInicial: precio,
        ingreso,
        cantidad: 0,
        multiplicador: 1,
        nivelNecesario,
        mejoraComprada: false,
        empleados: [0, 0, 0, 0],
        gerente: -1,

        mejora: {
            nombre: mejoraNombre,
            precio: precio * 4,
            multiplicador: 2
        }
    };

}


// ========================================
// 6. LISTA DE NEGOCIOS
// ========================================

const negocios = [

    crearNegocio(
        "🥤 Puesto de limonada",
        "Tu primer pequeño negocio.",
        50, 1, 1,
        "Recetas mejoradas"
    ),

    crearNegocio(
        "🥖 Panadería",
        "Producción artesanal de alimentos.",
        250, 5, 2,
        "Hornos industriales"
    ),

    crearNegocio(
        "🏪 Kiosco",
        "Un comercio de barrio.",
        1000, 15, 3,
        "Ampliación de inventario"
    ),

    crearNegocio(
        "🛒 Supermercado",
        "Un negocio de gran escala.",
        10000, 100, 5,
        "Cajas automáticas"
    ),

    crearNegocio(
        "🏭 Fábrica",
        "Producción industrial.",
        100000, 750, 8,
        "Maquinaria avanzada"
    ),

    crearNegocio(
        "💻 Empresa tecnológica",
        "Innovación y desarrollo.",
        1000000, 5000, 12,
        "Inteligencia artificial"
    ),

    crearNegocio(
        "🍽️ Restaurante",
        "Un establecimiento gastronómico.",
        2500000, 12000, 14,
        "Cocina profesional"
    ),

    crearNegocio(
        "🏋️ Gimnasio",
        "Un centro de entrenamiento y bienestar.",
        4000000, 18000, 16,
        "Equipamiento profesional"
    ),

    crearNegocio(
        "🎮 Empresa de videojuegos",
        "Desarrollá y comercializá videojuegos.",
        8000000, 35000, 18,
        "Motor gráfico avanzado"
    ),

    crearNegocio(
        "🎬 Cine",
        "Una cadena de salas cinematográficas.",
        15000000, 65000, 20,
        "Proyección de última generación"
    ),

    crearNegocio(
        "🎭 Teatro",
        "Espectáculos y producciones artísticas.",
        25000000, 100000, 22,
        "Gran sala de espectáculos"
    ),

    crearNegocio(
        "🏨 Hotel",
        "Un establecimiento de alojamiento turístico.",
        50000000, 200000, 24,
        "Ampliación de habitaciones"
    ),

    crearNegocio(
        "🚗 Concesionaria",
        "Compra y venta de vehículos.",
        100000000, 400000, 26,
        "Sucursal de lujo"
    ),

    crearNegocio(
        "🍴 Cadena de restaurantes",
        "Una red de restaurantes en expansión.",
        200000000, 800000, 28,
        "Expansión internacional"
    ),

    crearNegocio(
        "🚚 Empresa de logística",
        "Transporte y distribución de mercancías.",
        400000000, 1500000, 30,
        "Flota de transporte avanzada"
    ),

    crearNegocio(
        "📺 Canal de televisión",
        "Producción y distribución de contenidos.",
        800000000, 3000000, 32,
        "Estudios de alta definición"
    ),

    crearNegocio(
        "🏗️ Constructora",
        "Desarrollo de edificios y grandes obras.",
        1500000000, 6000000, 34,
        "Maquinaria de construcción"
    ),

    crearNegocio(
        "🎢 Parque de diversiones",
        "Un gran complejo de entretenimiento.",
        3000000000, 12000000, 36,
        "Nuevas atracciones"
    ),

    crearNegocio(
        "🖥️ Empresa de software",
        "Desarrollo de programas y soluciones digitales.",
        6000000000, 25000000, 38,
        "Plataforma tecnológica propia"
    ),

    crearNegocio(
        "🛢️ Empresa petrolera",
        "Extracción y comercialización de energía.",
        12000000000, 50000000, 40,
        "Infraestructura energética"
    ),

    crearNegocio(
        "✈️ Aerolínea",
        "Transporte aéreo de pasajeros y mercancías.",
        25000000000, 100000000, 42,
        "Flota internacional"
    ),

    crearNegocio(
        "🏦 Banco",
        "Una entidad financiera de gran escala.",
        50000000000, 200000000, 45,
        "Red bancaria internacional"
    )

];


// ========================================
// 7. SISTEMA DE ETAPAS EMPRESARIALES
// ========================================

let etapaActual = 1;

const etapasEmpresariales = [

    {
        nombre: "Primer emprendimiento",
        descripcion: "Construí tu primer negocio y comenzá tu camino empresarial.",
        negocio: 0,
        nivelNecesario: 1,
        dineroNecesario: 0,
        recompensa: 500
    },

    {
        nombre: "Comercio local",
        descripcion: "Convertite en un comerciante establecido.",
        negocio: 1,
        nivelNecesario: 3,
        dineroNecesario: 5000,
        recompensa: 2500
    },

    {
        nombre: "Expansión comercial",
        descripcion: "Expandí tu presencia comercial.",
        negocio: 2,
        nivelNecesario: 6,
        dineroNecesario: 50000,
        recompensa: 10000
    },

    {
        nombre: "Cadena empresarial",
        descripcion: "Administrá una cadena de supermercados.",
        negocio: 3,
        nivelNecesario: 10,
        dineroNecesario: 500000,
        recompensa: 50000
    },

    {
        nombre: "Industrialización",
        descripcion: "Convertite en un empresario industrial.",
        negocio: 4,
        nivelNecesario: 15,
        dineroNecesario: 5000000,
        recompensa: 250000
    },

    {
        nombre: "Innovación tecnológica",
        descripcion: "Ingresá al mercado tecnológico.",
        negocio: 5,
        nivelNecesario: 22,
        dineroNecesario: 50000000,
        recompensa: 1000000
    },

    {
        nombre: "Imperio financiero",
        descripcion: "Expandí tu imperio hacia las finanzas.",
        negocio: 21,
        nivelNecesario: 45,
        dineroNecesario: 50000000000,
        recompensa: 500000000
    },

    {
        nombre: "Multinacional",
        descripcion: "Convertí tu empresa en una corporación internacional.",
        negocio: 20,
        nivelNecesario: 50,
        dineroNecesario: 100000000000,
        recompensa: 2500000000
    }

];


// ========================================
// 8. MEJORAS GENERALES
// ========================================

const mejorasGenerales = [

    {
        nombre: "📢 Publicidad",
        descripcion: "Aumenta todos los ingresos un 10%.",
        precio: 1000,
        multiplicador: 1.10,
        comprada: false
    },

    {
        nombre: "📋 Administración eficiente",
        descripcion: "Aumenta todos los ingresos un 25%.",
        precio: 10000,
        multiplicador: 1.25,
        comprada: false
    },

    {
        nombre: "⚙️ Automatización",
        descripcion: "Aumenta todos los ingresos un 50%.",
        precio: 100000,
        multiplicador: 1.50,
        comprada: false
    },

    {
        nombre: "🌎 Expansión empresarial",
        descripcion: "Duplica todos los ingresos.",
        precio: 1000000,
        multiplicador: 2,
        comprada: false
    }

];


// ========================================
// 9. NAVEGACIÓN DEL MENÚ
// ========================================

function mostrarSeccion(nombre) {

    const secciones = document.querySelectorAll(".panel-seccion");
    const botones = document.querySelectorAll(".menu-boton");

    const destino = document.getElementById("seccion-" + nombre);

    if (!destino) {
        console.error("No se encontró la sección:", nombre);
        return;
    }

    secciones.forEach(seccion => {
        seccion.hidden = true;
    });

    destino.hidden = false;

    botones.forEach(boton => {

        boton.classList.toggle(
            "activo",
            boton.dataset.seccion === nombre
        );

    });

}

document.querySelectorAll(".menu-boton[data-seccion]").forEach(boton => {

    boton.addEventListener("click", () => {
        mostrarSeccion(boton.dataset.seccion);
    });

});


// ========================================
// 10. FORMATO DE DINERO
// ========================================

function formatoDinero(valor) {

    return "$" + Math.floor(valor).toLocaleString("es-AR");

}

function formatoDineroDetallado(valor) {

    return "$" + valor.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


// ========================================
// 11. EXPERIENCIA Y NIVELES
// ========================================

function ganarExperiencia(cantidad) {

    experiencia += cantidad;

    while (experiencia >= experienciaNecesaria) {

        experiencia -= experienciaNecesaria;

        nivel++;

        experienciaNecesaria = Math.floor(
            experienciaNecesaria * 1.5
        );

        alert(
            "¡SUBISTE DE NIVEL!\n\n" +
            "Ahora sos nivel " + nivel
        );

    }

    actualizarNivel();
    actualizarNegocios();
    actualizarPersonal();
    actualizarProgresion();

}


function actualizarNivel() {

    const elementoNivel = document.getElementById("nivel");
    const elementoExperiencia = document.getElementById("experiencia");

    if (elementoNivel) {
        elementoNivel.textContent = nivel;
    }

    if (elementoExperiencia) {

        elementoExperiencia.textContent =
            experiencia + " / " + experienciaNecesaria;

    }

}


// ========================================
// 12. MULTIPLICADOR GENERAL
// ========================================

function calcularMultiplicadorGeneral() {

    multiplicadorGeneral = 1;

    mejorasGenerales.forEach(mejora => {

        if (mejora.comprada) {
            multiplicadorGeneral *= mejora.multiplicador;
        }

    });

}


// ========================================
// 13. CALCULAR PRODUCCIÓN Y SUELDOS
// ========================================

function calcularIngresos() {

    let ingresosBase = 0;
    let sueldosTotales = 0;

    negocios.forEach(negocio => {

        const bonificacionEmpleados = negocio.empleados.reduce(
            (total, cantidad, indice) => {

                return total +
                    cantidad * tiposEmpleados[indice].bonificacion;

            },
            0
        );

        const sueldoEmpleados = negocio.empleados.reduce(
            (total, cantidad, indice) => {

                return total +
                    cantidad * tiposEmpleados[indice].sueldo;

            },
            0
        );

        const gerente = tiposGerentes[negocio.gerente];

        const bonificacionGerente = gerente
            ? gerente.bonificacion
            : 0;

        const sueldoGerente = gerente
            ? gerente.sueldo
            : 0;

        const produccion =
            negocio.cantidad *
            negocio.ingreso *
            negocio.multiplicador *
            (
                1 +
                bonificacionEmpleados +
                bonificacionGerente
            );

        ingresosBase += produccion;

        sueldosTotales += sueldoEmpleados + sueldoGerente;

    });

    ingresosBrutosPorSegundo =
        ingresosBase *
        multiplicadorGeneral *
        multiplicadorRenacimiento;

    gastosOperativosPorSegundo = sueldosTotales;

    ingresosPorSegundo =
        ingresosBrutosPorSegundo -
        gastosOperativosPorSegundo;

}


// ========================================
// 14. PANEL FINANCIERO
// ========================================

function actualizarPanelFinanciero() {

    const capital = document.getElementById("capital-panel");

    if (capital) {
        capital.textContent = formatoDinero(dinero);
    }

    const ingresosBrutos = document.getElementById("ingresos-brutos");

    if (ingresosBrutos) {

        ingresosBrutos.textContent =
            formatoDineroDetallado(ingresosBrutosPorSegundo) + "/s";

    }

    const gastos = document.getElementById("gastos-operativos");

    if (gastos) {

        gastos.textContent =
            formatoDineroDetallado(gastosOperativosPorSegundo) + "/s";

    }

    const ganancia = document.getElementById("ganancia-neta");

    if (ganancia) {

        ganancia.textContent =
            formatoDineroDetallado(ingresosPorSegundo) + "/s";

    }

    const negociosActivos = document.getElementById("negocios-activos");

    if (negociosActivos) {

        negociosActivos.textContent = negocios.filter(
            negocio => negocio.cantidad > 0
        ).length;

    }

    let personalTotal = 0;

    negocios.forEach(negocio => {

        personalTotal += negocio.empleados.reduce(
            (total, cantidad) => total + cantidad,
            0
        );

        if (negocio.gerente !== -1) {
            personalTotal++;
        }

    });

    const personal = document.getElementById("personal-total");

    if (personal) {
        personal.textContent = personalTotal;
    }

}


// ========================================
// 15. ESTADÍSTICAS
// ========================================

function actualizarEstadisticas() {

    const elementoDinero = document.getElementById("dinero");
    const elementoIngresos = document.getElementById("ingresos");

    if (elementoDinero) {
        elementoDinero.textContent = formatoDinero(dinero);
    }

    if (elementoIngresos) {

        elementoIngresos.textContent =
            formatoDinero(ingresosPorSegundo) + "/s";

    }

    actualizarPanelFinanciero();

}


// ========================================
// 16. SISTEMA DE PROGRESIÓN EMPRESARIAL
// ========================================

function obtenerEtapaActual() {

    return etapasEmpresariales[etapaActual - 1] || null;

}


function comprobarObjetivosEtapa() {

    const etapa = obtenerEtapaActual();

    if (!etapa) return false;

    const negocio = negocios[etapa.negocio];

    const tieneNegocio = negocio && negocio.cantidad >= 1;

    const tieneNivel = nivel >= etapa.nivelNecesario;

    const tieneDinero = dinero >= etapa.dineroNecesario;

    return tieneNegocio && tieneNivel && tieneDinero;

}


function actualizarProgresion() {

    const seccion = document.getElementById("seccion-progresion");

    if (!seccion) return;

    let contenedor = document.getElementById("contenido-progresion");

    if (!contenedor) {

        contenedor = document.createElement("div");

        contenedor.id = "contenido-progresion";

        seccion.appendChild(contenedor);

    }

    const etapa = obtenerEtapaActual();

    if (!etapa) {

        contenedor.innerHTML = `

            <div class="tarjeta-progresion">

                <h2>🏆 ¡IMPERIO COMPLETADO!</h2>

                <p>Completaste todas las etapas empresariales.</p>

                <p>Tu empresa se convirtió en una de las mayores corporaciones del mundo.</p>

            </div>

        `;

        return;

    }

    const negocio = negocios[etapa.negocio];

    const tieneNegocio = negocio.cantidad >= 1;
    const tieneNivel = nivel >= etapa.nivelNecesario;
    const tieneDinero = dinero >= etapa.dineroNecesario;

    const completada = comprobarObjetivosEtapa();

    contenedor.innerHTML = `

        <div class="tarjeta-progresion">

            <h2>🏢 ETAPA ${etapaActual} DE ${etapasEmpresariales.length}</h2>

            <h3>${etapa.nombre}</h3>

            <p>${etapa.descripcion}</p>

            <hr>

            <h3>📋 Objetivos empresariales</h3>

            <p>
                ${tieneNegocio ? "✅" : "🔒"}
                Comprar al menos una unidad de ${negocio.nombre}
            </p>

            <p>
                ${tieneNivel ? "✅" : "🔒"}
                Alcanzar el nivel ${etapa.nivelNecesario}
                (Actual: ${nivel})
            </p>

            <p>
                ${tieneDinero ? "✅" : "🔒"}
                Tener ${formatoDinero(etapa.dineroNecesario)}
            </p>

            <hr>

            <h3>🎁 Recompensa</h3>

            <p>${formatoDinero(etapa.recompensa)}</p>

            <button
                id="boton-reclamar-etapa"
                ${completada ? "" : "disabled"}
            >

                ${
                    completada
                    ? "RECLAMAR RECOMPENSA"
                    : "OBJETIVOS INCOMPLETOS"
                }

            </button>

        </div>

    `;

    const boton = document.getElementById("boton-reclamar-etapa");

    if (boton) {

        boton.addEventListener("click", reclamarEtapa);

    }

}


function reclamarEtapa() {

    if (!comprobarObjetivosEtapa()) {

        alert("Todavía no cumpliste todos los objetivos.");

        return;

    }

    const etapa = obtenerEtapaActual();

    if (!etapa) return;

    dinero += etapa.recompensa;

    dineroAcumulado += etapa.recompensa;

    const nombreEtapa = etapa.nombre;
    const recompensa = etapa.recompensa;

    etapaActual++;

    actualizarEstadisticas();
    actualizarProgresion();
    actualizarRenacimiento();

    guardarPartida();

    alert(
        "¡ETAPA COMPLETADA!\n\n" +
        nombreEtapa + "\n\n" +
        "Recompensa: " + formatoDinero(recompensa)
    );

}


// ========================================
// 17. PANEL DE RENACIMIENTO
// ========================================

function actualizarRenacimiento() {

    const cantidad = document.getElementById("cantidad-renacimientos");
    const bonificacionElemento = document.getElementById("bonificacion-renacimiento");
    const costoElemento = document.getElementById("costo-renacimiento");
    const estado = document.getElementById("estado-renacimiento");
    const boton = document.getElementById("boton-renacimiento");

    if (!cantidad || !bonificacionElemento || !costoElemento || !estado || !boton) {
        return;
    }

    const costo =
        costoBaseRenacimiento * Math.pow(2, renacimientos);

    const bonificacion = renacimientos * 25;

    cantidad.textContent = renacimientos;

    bonificacionElemento.textContent =
        "+" + bonificacion + "%";

    costoElemento.textContent =
        formatoDinero(costo);

    if (dinero >= costo) {

        estado.textContent =
            "¡Ya podés realizar un renacimiento!";

        boton.disabled = false;

    } else {

        estado.textContent =
            "Necesitás " +
            formatoDinero(costo - dinero) +
            " más para renacer.";

        boton.disabled = true;

    }

}


// ========================================
// 18. REALIZAR RENACIMIENTO
// ========================================

function realizarRenacimiento() {

    const costo =
        costoBaseRenacimiento * Math.pow(2, renacimientos);

    if (dinero < costo) {

        alert("No tenés suficiente dinero para renacer.");

        return;

    }

    const confirmar = confirm(

        "¿Estás seguro de que querés renacer?\n\n" +

        "Perderás tus negocios, empleados, mejoras, niveles y etapas.\n\n" +

        "Recibirás un 25% permanente de ingresos adicionales."

    );

    if (!confirmar) return;

    renacimientos++;

    multiplicadorRenacimiento =
        1 + (renacimientos * 0.25);

    dinero = 100;
    dineroAcumulado = 100;

    nivel = 1;
    experiencia = 0;
    experienciaNecesaria = 100;

    etapaActual = 1;

    negocios.forEach(negocio => {

        negocio.precio = negocio.precioInicial;

        negocio.cantidad = 0;

        negocio.multiplicador = 1;

        negocio.mejoraComprada = false;

        negocio.empleados = [0, 0, 0, 0];

        negocio.gerente = -1;

    });

    mejorasGenerales.forEach(mejora => {

        mejora.comprada = false;

    });

    calcularMultiplicadorGeneral();

    calcularIngresos();

    actualizarNivel();
    actualizarNegocios();
    actualizarPersonal();
    actualizarMejorasGenerales();
    actualizarEstadisticas();
    actualizarProgresion();
    actualizarRenacimiento();

    guardarPartida();

    alert(

        "¡RENACIMIENTO COMPLETADO!\n\n" +

        "Renacimientos: " + renacimientos + "\n" +

        "Bonificación permanente: +" +
        (renacimientos * 25) + "%\n\n" +

        "¡Tu nuevo imperio comienza ahora!"

    );

}


// ========================================
// 19. GUARDAR PARTIDA
// ========================================

function guardarPartida() {

    const partida = {

        dinero,
        dineroAcumulado,
        fechaGuardado: Date.now(),

        nivel,
        experiencia,
        experienciaNecesaria,

        renacimientos,
        etapaActual,

        negocios: negocios.map(negocio => ({

            precio: negocio.precio,
            cantidad: negocio.cantidad,
            multiplicador: negocio.multiplicador,
            mejoraComprada: negocio.mejoraComprada,
            empleados: negocio.empleados,
            gerente: negocio.gerente

        })),

        mejorasGenerales: mejorasGenerales.map(mejora => ({

            comprada: mejora.comprada

        }))

    };

    localStorage.setItem(
        "imperioEconomico",
        JSON.stringify(partida)
    );

}


// ========================================
// 20. CARGAR PARTIDA
// ========================================

function cargarPartida() {

    const partidaGuardada =
        localStorage.getItem("imperioEconomico");

    if (!partidaGuardada) return;

    try {

        const partida = JSON.parse(partidaGuardada);

        if (
            typeof partida.dinero !== "number" ||
            !Array.isArray(partida.negocios) ||
            partida.negocios.length !== negocios.length
        ) {

            console.warn("La partida guardada no coincide con esta versión.");

            return;

        }

        dinero = partida.dinero;

        dineroAcumulado = partida.dineroAcumulado ?? dinero;

        nivel = partida.nivel ?? 1;

        experiencia = partida.experiencia ?? 0;

        experienciaNecesaria =
            partida.experienciaNecesaria ?? 100;

        renacimientos = partida.renacimientos ?? 0;

        etapaActual = partida.etapaActual ?? 1;

        etapaActual = Math.max(
            1,
            Math.min(etapaActual, etapasEmpresariales.length + 1)
        );

        multiplicadorRenacimiento =
            1 + (renacimientos * 0.25);

        partida.negocios.forEach((datos, indice) => {

            const negocio = negocios[indice];

            negocio.precio = datos.precio ?? negocio.precioInicial;

            negocio.cantidad = datos.cantidad ?? 0;

            negocio.multiplicador = datos.multiplicador ?? 1;

            negocio.mejoraComprada = datos.mejoraComprada ?? false;

            negocio.empleados =
                Array.isArray(datos.empleados)
                    ? datos.empleados
                    : [0, 0, 0, 0];

            negocio.gerente =
                Number.isInteger(datos.gerente)
                    ? datos.gerente
                    : -1;

        });

        if (Array.isArray(partida.mejorasGenerales)) {

            partida.mejorasGenerales.forEach((datos, indice) => {

                if (mejorasGenerales[indice]) {

                    mejorasGenerales[indice].comprada =
                        datos.comprada ?? false;

                }

            });

        }

        calcularMultiplicadorGeneral();

        calcularIngresos();

        // GANANCIAS OFFLINE

        if (partida.fechaGuardado) {

            let segundosDesconectado =
                (Date.now() - partida.fechaGuardado) / 1000;

            segundosDesconectado = Math.max(
                0,
                Math.min(segundosDesconectado, 8 * 60 * 60)
            );

            const gananciasOffline =
                ingresosPorSegundo * segundosDesconectado;

            dinero += gananciasOffline;

            dineroAcumulado += Math.max(0, gananciasOffline);

            if (gananciasOffline > 0) {

                alert(

                    "¡Bienvenido nuevamente!\n\n" +

                    "Tus empresas generaron " +

                    formatoDinero(gananciasOffline) +

                    " mientras estabas desconectado."

                );

            }

        }

    } catch (error) {

        console.error("Error al cargar la partida:", error);

    }

}


// ========================================
// 21. TRABAJO MANUAL
// ========================================

const botonTrabajar = document.getElementById("trabajar");

if (botonTrabajar) {

    botonTrabajar.addEventListener("click", () => {

        dinero += 1;

        dineroAcumulado += 1;

        actualizarEstadisticas();
        actualizarRenacimiento();
        actualizarProgresion();

        guardarPartida();

    });

}


// ========================================
// 22. COMPRAR NEGOCIOS
// ========================================

function comprarNegocio(indice) {

    const negocio = negocios[indice];

    if (!negocio) return;

    if (nivel < negocio.nivelNecesario) {

        alert(
            "Necesitás alcanzar el nivel " +
            negocio.nivelNecesario
        );

        return;

    }

    if (dinero < negocio.precio) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= negocio.precio;

    negocio.cantidad++;

    negocio.precio = Math.floor(
        negocio.precio * 1.15
    );

    ganarExperiencia(25);

    calcularIngresos();

    actualizarNegocios();
    actualizarPersonal();
    actualizarEstadisticas();
    actualizarRenacimiento();
    actualizarProgresion();

    guardarPartida();

}


// ========================================
// 23. COMPRAR MEJORAS DE NEGOCIOS
// ========================================

function comprarMejora(indice) {

    const negocio = negocios[indice];

    if (!negocio) return;

    if (negocio.cantidad === 0) {

        alert("Primero necesitás comprar este negocio.");

        return;

    }

    if (negocio.mejoraComprada) {

        alert("Ya compraste esta mejora.");

        return;

    }

    if (dinero < negocio.mejora.precio) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= negocio.mejora.precio;

    negocio.multiplicador *= negocio.mejora.multiplicador;

    negocio.mejoraComprada = true;

    ganarExperiencia(50);

    calcularIngresos();

    actualizarNegocios();
    actualizarEstadisticas();
    actualizarRenacimiento();

    guardarPartida();

}


// ========================================
// 24. CONTRATAR EMPLEADOS
// ========================================

function contratarEmpleado(indiceNegocio, indiceEmpleado) {

    const negocio = negocios[indiceNegocio];

    const empleado = tiposEmpleados[indiceEmpleado];

    if (!negocio || !empleado) return;

    if (negocio.cantidad === 0) {

        alert("Primero necesitás comprar este negocio.");

        return;

    }

    if (dinero < empleado.precio) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= empleado.precio;

    negocio.empleados[indiceEmpleado]++;

    calcularIngresos();

    actualizarPersonal();
    actualizarEstadisticas();
    actualizarRenacimiento();

    guardarPartida();

}


// ========================================
// 25. CONTRATAR GERENTES
// ========================================

function contratarGerente(indiceNegocio, indiceGerente) {

    const negocio = negocios[indiceNegocio];

    const gerente = tiposGerentes[indiceGerente];

    if (!negocio || !gerente) return;

    if (negocio.cantidad === 0) {

        alert("Primero necesitás comprar este negocio.");

        return;

    }

    if (
        negocio.gerente !== -1 &&
        indiceGerente <= negocio.gerente
    ) {

        alert("Ya tenés un gerente de esa categoría o superior.");

        return;

    }

    if (dinero < gerente.precio) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= gerente.precio;

    negocio.gerente = indiceGerente;

    calcularIngresos();

    actualizarPersonal();
    actualizarEstadisticas();
    actualizarRenacimiento();

    guardarPartida();

}


// ========================================
// 26. MOSTRAR NEGOCIOS
// ========================================

function actualizarNegocios() {

    const lista = document.getElementById("lista-negocios");

    if (!lista) return;

    lista.innerHTML = "";

    negocios.forEach((negocio, indice) => {

        const tarjeta = document.createElement("div");

        const desbloqueado =
            nivel >= negocio.nivelNecesario;

        const bonificacionEmpleados = negocio.empleados.reduce(
            (total, cantidad, i) => {

                return total +
                    cantidad * tiposEmpleados[i].bonificacion;

            },
            0
        );

        const gerenteActual = tiposGerentes[negocio.gerente];

        const bonificacionGerente = gerenteActual
            ? gerenteActual.bonificacion
            : 0;

        const produccion =
            negocio.ingreso *
            negocio.cantidad *
            negocio.multiplicador *
            (
                1 +
                bonificacionEmpleados +
                bonificacionGerente
            ) *
            multiplicadorGeneral *
            multiplicadorRenacimiento;

        tarjeta.innerHTML = `

            <h3>${negocio.nombre}</h3>

            <p>${negocio.descripcion}</p>

            <p>Unidades: ${negocio.cantidad}</p>

            <p>
                Producción total:
                ${formatoDinero(produccion)}/s
            </p>

            <p>Precio: ${formatoDinero(negocio.precio)}</p>

            <p>⭐ Nivel necesario: ${negocio.nivelNecesario}</p>

            <button class="comprar" ${!desbloqueado ? "disabled" : ""}>
                ${
                    desbloqueado
                    ? "COMPRAR NEGOCIO"
                    : "🔒 DESBLOQUEAR EN NIVEL " + negocio.nivelNecesario
                }
            </button>

            <hr style="margin:15px 0; opacity:0.2;">

            <h4>⬆️ Mejora empresarial</h4>

            <p>${negocio.mejora.nombre}</p>

            <p>
                Multiplicador: x${negocio.mejora.multiplicador}
            </p>

            <p>
                Precio: ${formatoDinero(negocio.mejora.precio)}
            </p>

            <button class="mejorar" ${negocio.mejoraComprada ? "disabled" : ""}>
                ${
                    negocio.mejoraComprada
                    ? "MEJORA COMPRADA"
                    : "COMPRAR MEJORA"
                }
            </button>

        `;

        tarjeta.querySelector(".comprar").addEventListener(
            "click",
            () => comprarNegocio(indice)
        );

        tarjeta.querySelector(".mejorar").addEventListener(
            "click",
            () => comprarMejora(indice)
        );

        lista.appendChild(tarjeta);

    });

}


// ========================================
// 27. MOSTRAR PERSONAL
// ========================================

function actualizarPersonal() {

    const lista = document.getElementById("lista-personal");

    if (!lista) return;

    lista.innerHTML = "";

    negocios.forEach((negocio, indiceNegocio) => {

        const tarjeta = document.createElement("div");

        if (negocio.cantidad === 0) {

            tarjeta.innerHTML = `

                <h3>${negocio.nombre}</h3>

                <p>🔒 Primero necesitás comprar este negocio.</p>

                <p>Nivel necesario: ${negocio.nivelNecesario}</p>

            `;

            lista.appendChild(tarjeta);

            return;

        }

        const gerenteActual = tiposGerentes[negocio.gerente];

        tarjeta.innerHTML = `

            <h3>${negocio.nombre}</h3>

            <p>Unidades de negocio: ${negocio.cantidad}</p>

            <hr>

            <h4>👷 Empleados</h4>

            <div class="empleados">

                ${tiposEmpleados.map((empleado, i) => `

                    <div class="empleado">

                        <h4>${empleado.nombre}</h4>

                        <p>Contratados: ${negocio.empleados[i]}</p>

                        <p>
                            Bonificación:
                            +${empleado.bonificacion * 100}%
                        </p>

                        <p>
                            Sueldo:
                            ${formatoDineroDetallado(empleado.sueldo)}/s
                        </p>

                        <p>
                            Contratación:
                            ${formatoDinero(empleado.precio)}
                        </p>

                        <button
                            class="contratar"
                            data-empleado="${i}"
                        >
                            CONTRATAR
                        </button>

                    </div>

                `).join("")}

            </div>

            <hr>

            <h4>💼 Gerencia empresarial</h4>

            ${
                gerenteActual
                ? `
                    <p>Gerente actual: ${gerenteActual.nombre}</p>

                    <p>
                        Bonificación:
                        +${gerenteActual.bonificacion * 100}%
                    </p>

                    <p>
                        Sueldo:
                        ${formatoDineroDetallado(gerenteActual.sueldo)}/s
                    </p>
                `
                : `
                    <p>Este negocio todavía no tiene gerente.</p>
                `
            }

            <div class="gerentes">

                ${tiposGerentes.map((gerente, i) => {

                    const contratado = negocio.gerente === i;

                    const categoriaSuperada = negocio.gerente > i;

                    const noDisponible =
                        contratado || categoriaSuperada;

                    return `

                        <div class="gerente">

                            <h4>${gerente.nombre}</h4>

                            <p>
                                Bonificación:
                                +${gerente.bonificacion * 100}%
                            </p>

                            <p>
                                Sueldo:
                                ${formatoDineroDetallado(gerente.sueldo)}/s
                            </p>

                            <p>
                                Contratación:
                                ${formatoDinero(gerente.precio)}
                            </p>

                            <button
                                class="contratar-gerente"
                                data-gerente="${i}"
                                ${noDisponible ? "disabled" : ""}
                            >

                                ${
                                    contratado
                                    ? "GERENTE ACTUAL"
                                    : categoriaSuperada
                                    ? "CATEGORÍA SUPERADA"
                                    : "CONTRATAR GERENTE"
                                }

                            </button>

                        </div>

                    `;

                }).join("")}

            </div>

        `;

        tarjeta.querySelectorAll(".contratar").forEach(boton => {

            boton.addEventListener("click", () => {

                const empleado = Number(boton.dataset.empleado);

                contratarEmpleado(indiceNegocio, empleado);

            });

        });

        tarjeta.querySelectorAll(".contratar-gerente").forEach(boton => {

            boton.addEventListener("click", () => {

                const gerente = Number(boton.dataset.gerente);

                contratarGerente(indiceNegocio, gerente);

            });

        });

        lista.appendChild(tarjeta);

    });

}


// ========================================
// 28. COMPRAR MEJORAS GENERALES
// ========================================

function comprarMejoraGeneral(indice) {

    const mejora = mejorasGenerales[indice];

    if (!mejora || mejora.comprada) return;

    if (dinero < mejora.precio) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= mejora.precio;

    mejora.comprada = true;

    calcularMultiplicadorGeneral();

    calcularIngresos();

    actualizarNegocios();
    actualizarEstadisticas();
    actualizarMejorasGenerales();
    actualizarRenacimiento();

    guardarPartida();

}


// ========================================
// 29. MOSTRAR MEJORAS GENERALES
// ========================================

function actualizarMejorasGenerales() {

    const lista = document.getElementById("lista-mejoras");

    if (!lista) return;

    lista.innerHTML = "";

    mejorasGenerales.forEach((mejora, indice) => {

        const tarjeta = document.createElement("div");

        tarjeta.innerHTML = `

            <h3>${mejora.nombre}</h3>

            <p>${mejora.descripcion}</p>

            <p>Precio: ${formatoDinero(mejora.precio)}</p>

            <p>Multiplicador: x${mejora.multiplicador}</p>

            <button ${mejora.comprada ? "disabled" : ""}>
                ${
                    mejora.comprada
                    ? "MEJORA COMPRADA"
                    : "COMPRAR MEJORA"
                }
            </button>

        `;

        tarjeta.querySelector("button").addEventListener(
            "click",
            () => comprarMejoraGeneral(indice)
        );

        lista.appendChild(tarjeta);

    });

}


// ========================================
// 30. CONECTAR BOTÓN DE RENACIMIENTO
// ========================================

const botonRenacimiento =
    document.getElementById("boton-renacimiento");

if (botonRenacimiento) {

    botonRenacimiento.addEventListener(
        "click",
        realizarRenacimiento
    );

}


// ========================================
// 31. PRODUCCIÓN AUTOMÁTICA
// ========================================

setInterval(() => {

    dinero += ingresosPorSegundo;

    dineroAcumulado += Math.max(0, ingresosPorSegundo);

    actualizarEstadisticas();

    actualizarRenacimiento();

    actualizarProgresion();

    guardarPartida();

}, 1000);


// ========================================
// 32. INICIAR JUEGO
// ========================================

cargarPartida();

calcularMultiplicadorGeneral();

calcularIngresos();

actualizarEstadisticas();

actualizarNivel();

actualizarNegocios();

actualizarPersonal();

actualizarMejorasGenerales();

actualizarRenacimiento();

actualizarProgresion();

mostrarSeccion("empresas");

guardarPartida();
// ==================================================
// SISTEMA DE INVERSIONES
// ==================================================

// ==================================================
// IMPERIO ECONÓMICO
// NUEVO MERCADO BURSÁTIL
// ==================================================


// ==================================================
// 1. ACTIVOS DEL MERCADO
// ==================================================

let inversiones = [

    {
        nombre: "🏦 Plazo fijo",
        descripcion: "Inversión conservadora.",
        precioBase: 10000,
        precio: 10000,
        porcentaje: 0.02,
        intervalo: 60,
        nivel: 1,
        volatilidad: 0.003,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [10000],
        variacion: 0
    },

    {
        nombre: "📈 Acciones",
        descripcion: "Participaciones en empresas.",
        precioBase: 50000,
        precio: 50000,
        porcentaje: 0.05,
        intervalo: 90,
        nivel: 5,
        volatilidad: 0.025,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [50000],
        variacion: 0
    },

    {
        nombre: "🏢 Bienes raíces",
        descripcion: "Propiedades e inversiones inmobiliarias.",
        precioBase: 250000,
        precio: 250000,
        porcentaje: 0.03,
        intervalo: 45,
        nivel: 10,
        volatilidad: 0.008,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [250000],
        variacion: 0
    },

    {
        nombre: "🪙 Fondo de inversión",
        descripcion: "Cartera diversificada de activos.",
        precioBase: 1000000,
        precio: 1000000,
        porcentaje: 0.08,
        intervalo: 120,
        nivel: 15,
        volatilidad: 0.015,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [1000000],
        variacion: 0
    },

    {
        nombre: "🌎 Fondo internacional",
        descripcion: "Inversiones en mercados internacionales.",
        precioBase: 10000000,
        precio: 10000000,
        porcentaje: 0.12,
        intervalo: 180,
        nivel: 20,
        volatilidad: 0.035,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [10000000],
        variacion: 0
    }

];


// ==================================================
// 2. ESTADÍSTICAS DEL MERCADO
// ==================================================

let gananciasInversiones = 0;
let gananciasRealizadas = 0;

let operacionesMercado = 0;


// ==================================================
// 3. FORMATO DE PORCENTAJES
// ==================================================

function formatoPorcentaje(valor) {

    const signo = valor > 0 ? "+" : "";

    return signo + valor.toFixed(2) + "%";

}


// ==================================================
// 4. COMPRAR ACTIVOS
// ==================================================

function comprarInversion(indice) {

    const inversion = inversiones[indice];

    if (!inversion) return;

    if (nivel < inversion.nivel) {

        alert(
            "Necesitás alcanzar el nivel " +
            inversion.nivel
        );

        return;

    }

    const precioCompra = inversion.precio;

    if (dinero < precioCompra) {

        alert("No tenés suficiente dinero.");

        return;

    }

    // Descontar dinero

    dinero -= precioCompra;

    // Calcular costo promedio

    const capitalAnterior =
        inversion.cantidad * inversion.costoPromedio;

    inversion.cantidad++;

    inversion.costoPromedio =
        (capitalAnterior + precioCompra) /
        inversion.cantidad;

    operacionesMercado++;

    actualizarTodoMercado();

    guardarInversiones();

    guardarPartida();

}


// ==================================================
// 5. VENDER ACTIVOS
// ==================================================

function venderInversion(indice) {

    const inversion = inversiones[indice];

    if (!inversion || inversion.cantidad <= 0) return;

    const precioVenta = inversion.precio;

    // Ganancia o pérdida de la operación

    const resultado =
        precioVenta - inversion.costoPromedio;

    gananciasRealizadas += resultado;

    // Acreditar dinero

    dinero += precioVenta;

    inversion.cantidad--;

    if (inversion.cantidad === 0) {
        inversion.costoPromedio = 0;
    }

    operacionesMercado++;

    actualizarTodoMercado();

    guardarInversiones();

    guardarPartida();

}


// ==================================================
// 6. ACTUALIZAR COTIZACIONES
// ==================================================

function actualizarCotizaciones() {

    inversiones.forEach(inversion => {

        const precioAnterior = inversion.precio;

        // Fluctuación aleatoria

        const movimiento =
            (Math.random() * 2 - 1) *
            inversion.volatilidad;

        // Actualizar precio

        inversion.precio *= (1 + movimiento);

        // Evitar que el activo pierda casi todo su valor

        inversion.precio = Math.max(
            inversion.precioBase * 0.35,
            inversion.precio
        );

        // Guardar variación porcentual

        inversion.variacion =
            ((inversion.precio - precioAnterior) /
            precioAnterior) * 100;

        // Guardar historial

        inversion.historial.push(inversion.precio);

        // Limitar historial

        if (inversion.historial.length > 40) {

            inversion.historial.shift();

        }

    });

    actualizarTodoMercado();

    guardarInversiones();

}


// ==================================================
// 7. RENDIMIENTOS AUTOMÁTICOS
// ==================================================

function procesarInversiones() {

    inversiones.forEach(inversion => {

        if (inversion.cantidad <= 0) return;

        inversion.tiempo++;

        if (inversion.tiempo >= inversion.intervalo) {

            const ganancia =
                inversion.precio *
                inversion.porcentaje *
                inversion.cantidad;

            dinero += ganancia;

            dineroAcumulado += ganancia;

            gananciasInversiones += ganancia;

            inversion.tiempo = 0;

        }

    });

    actualizarTodoMercado();

    guardarInversiones();

    guardarPartida();

}


// ==================================================
// 8. CALCULAR CAPITAL INVERTIDO
// ==================================================

function calcularCapitalInvertido() {

    return inversiones.reduce((total, inversion) => {

        return total +
            inversion.cantidad * inversion.costoPromedio;

    }, 0);

}


// ==================================================
// 9. CALCULAR VALOR DE CARTERA
// ==================================================

function calcularValorCartera() {

    return inversiones.reduce((total, inversion) => {

        return total +
            inversion.cantidad * inversion.precio;

    }, 0);

}


// ==================================================
// 10. CALCULAR RENDIMIENTO ESTIMADO
// ==================================================

function calcularRendimientoInversiones() {

    return inversiones.reduce((total, inversion) => {

        if (inversion.cantidad <= 0) return total;

        return total +
            (
                inversion.precio *
                inversion.porcentaje *
                inversion.cantidad /
                inversion.intervalo
            );

    }, 0);

}


// ==================================================
// 11. ACTUALIZAR RESUMEN
// ==================================================

function actualizarResumenMercado() {

    const dineroHTML =
        document.getElementById("mercado-dinero");

    const capitalHTML =
        document.getElementById("mercado-capital");

    const gananciasHTML =
        document.getElementById("mercado-ganancias");

    const rendimientoHTML =
        document.getElementById("mercado-rendimiento");

    if (dineroHTML) {

        dineroHTML.textContent = formatoDinero(dinero);

    }

    if (capitalHTML) {

        capitalHTML.textContent =
            formatoDinero(calcularValorCartera());

    }

    if (gananciasHTML) {

        const resultadoTotal =
            gananciasInversiones + gananciasRealizadas;

        gananciasHTML.textContent =
            formatoDineroDetallado(resultadoTotal);

        gananciasHTML.style.color =
            resultadoTotal >= 0 ? "#4ade80" : "#f87171";

    }

    if (rendimientoHTML) {

        rendimientoHTML.textContent =
            formatoDineroDetallado(
                calcularRendimientoInversiones()
            ) + "/s";

    }

}


// ==================================================
// 12. TABLA DE COTIZACIONES
// ==================================================

function actualizarTablaMercado() {

    const tabla =
        document.getElementById("tabla-cotizaciones");

    if (!tabla) return;

    tabla.innerHTML = "";

    inversiones.forEach((inversion, indice) => {

        const fila = document.createElement("tr");

        const bloqueada = nivel < inversion.nivel;

        let claseVariacion = "variacion-neutra";

        if (inversion.variacion > 0) {
            claseVariacion = "variacion-positiva";
        }

        if (inversion.variacion < 0) {
            claseVariacion = "variacion-negativa";
        }

        fila.innerHTML = `

            <td>
                ${inversion.nombre}
                ${bloqueada ? " 🔒" : ""}
            </td>

            <td>
                ${formatoDineroDetallado(inversion.precio)}
            </td>

            <td class="${claseVariacion}">
                ${formatoPorcentaje(inversion.variacion)}
            </td>

            <td>
                ${inversion.cantidad}
            </td>

            <td>

                <button
                    class="boton-comprar-mercado"
                    ${bloqueada || dinero < inversion.precio ? "disabled" : ""}
                >
                    ${bloqueada
                        ? "BLOQUEADO"
                        : "COMPRAR"}
                </button>

            </td>

        `;

        fila.querySelector(".boton-comprar-mercado")
            .addEventListener("click", () => {

                comprarInversion(indice);

            });

        tabla.appendChild(fila);

    });

}


// ==================================================
// 13. ACTUALIZAR CARTERA
// ==================================================

function actualizarCartera() {

    const cartera =
        document.getElementById("cartera-inversiones");

    if (!cartera) return;

    cartera.innerHTML = "";

    let cantidadActivos = 0;

    inversiones.forEach((inversion, indice) => {

        if (inversion.cantidad <= 0) return;

        cantidadActivos++;

        const valorActual =
            inversion.cantidad * inversion.precio;

        const capitalInvertido =
            inversion.cantidad * inversion.costoPromedio;

        const resultado =
            valorActual - capitalInvertido;

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-cartera";

        tarjeta.innerHTML = `

            <h3>${inversion.nombre}</h3>

            <p>
                Unidades:
                <strong>${inversion.cantidad}</strong>
            </p>

            <p>
                Precio promedio:
                <strong>
                    ${formatoDineroDetallado(inversion.costoPromedio)}
                </strong>
            </p>

            <p>
                Valor actual:
                <strong>
                    ${formatoDineroDetallado(valorActual)}
                </strong>
            </p>

            <p>
                Resultado:
                <strong style="color:${resultado >= 0 ? "#4ade80" : "#f87171"}">
                    ${formatoDineroDetallado(resultado)}
                </strong>
            </p>

            <p>
                Próximo rendimiento:
                ${Math.max(
                    0,
                    inversion.intervalo - inversion.tiempo
                )} segundos
            </p>

            <button class="boton-vender">
                VENDER UNA UNIDAD
            </button>

        `;

        tarjeta.querySelector(".boton-vender")
            .addEventListener("click", () => {

                venderInversion(indice);

            });

        cartera.appendChild(tarjeta);

    });

    if (cantidadActivos === 0) {

        cartera.innerHTML = `

            <div class="cartera-vacia">

                <h3>📭 Tu cartera está vacía</h3>

                <p>
                    Todavía no adquiriste activos financieros.
                </p>

                <p>
                    Explorá el mercado y realizá tu primera inversión.
                </p>

            </div>

        `;

    }

}


// ==================================================
// 14. GRÁFICO DE COTIZACIONES
// ==================================================

function dibujarGraficoMercado() {

    const canvas =
        document.getElementById("grafico-mercado");

    if (!canvas) return;

    const selector =
        document.getElementById("selector-grafico");

    if (!selector) return;

    const indice = Number(selector.value);

    const inversion = inversiones[indice];

    if (!inversion) return;

    const contexto = canvas.getContext("2d");

    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;

    if (ancho <= 0 || alto <= 0) return;

    const escala = window.devicePixelRatio || 1;

    canvas.width = ancho * escala;
    canvas.height = alto * escala;

    contexto.setTransform(escala, 0, 0, escala, 0, 0);

    contexto.clearRect(0, 0, ancho, alto);

    const historial = inversion.historial;

    if (historial.length < 2) return;

    const minimo = Math.min(...historial) * 0.995;
    const maximo = Math.max(...historial) * 1.005;

    const rango = Math.max(1, maximo - minimo);

    const margen = 25;

    const anchoGrafico = ancho - margen * 2;
    const altoGrafico = alto - margen * 2;

    // Líneas horizontales

    contexto.strokeStyle = "#374151";
    contexto.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const y =
            margen + (altoGrafico / 4) * i;

        contexto.beginPath();

        contexto.moveTo(margen, y);

        contexto.lineTo(ancho - margen, y);

        contexto.stroke();

    }

    // Línea de cotización

    contexto.beginPath();

    historial.forEach((precio, indice) => {

        const x =
            margen +
            (indice / (historial.length - 1)) *
            anchoGrafico;

        const y =
            margen +
            (
                (maximo - precio) / rango
            ) *
            altoGrafico;

        if (indice === 0) {

            contexto.moveTo(x, y);

        } else {

            contexto.lineTo(x, y);

        }

    });

    contexto.strokeStyle =
        inversion.variacion >= 0
            ? "#4ade80"
            : "#f87171";

    contexto.lineWidth = 2.5;

    contexto.stroke();

    // Precio actual

    contexto.fillStyle = "#f5c76b";

    contexto.font = "bold 13px Arial";

    contexto.fillText(
        formatoDinero(inversion.precio),
        margen,
        17
    );

}


// ==================================================
// 15. ACTUALIZAR TODO EL MERCADO
// ==================================================

function actualizarTodoMercado() {

    actualizarResumenMercado();

    actualizarTablaMercado();

    actualizarCartera();

    dibujarGraficoMercado();

    actualizarEstadisticas();

    actualizarRenacimiento();

    actualizarProgresion();

}


// ==================================================
// 16. GUARDAR INVERSIONES
// ==================================================

function guardarInversiones() {

    const datos = {

        inversiones: inversiones.map(inversion => ({

            precio: inversion.precio,

            cantidad: inversion.cantidad,

            costoPromedio: inversion.costoPromedio,

            tiempo: inversion.tiempo,

            historial: inversion.historial,

            variacion: inversion.variacion

        })),

        gananciasInversiones,

        gananciasRealizadas,

        operacionesMercado

    };

    localStorage.setItem(
        "imperioInversiones",
        JSON.stringify(datos)
    );

}


// ==================================================
// 17. CARGAR INVERSIONES
// ==================================================

function cargarInversiones() {

    const guardado =
        localStorage.getItem("imperioInversiones");

    if (!guardado) return;

    try {

        const datos = JSON.parse(guardado);

        // Compatibilidad con el guardado anterior

        const datosInversiones = Array.isArray(datos)
            ? datos
            : datos.inversiones;

        if (!Array.isArray(datosInversiones)) return;

        inversiones.forEach((inversion, indice) => {

            const guardadoInversion =
                datosInversiones[indice];

            if (!guardadoInversion) return;

            inversion.cantidad =
                guardadoInversion.cantidad || 0;

            inversion.precio =
                guardadoInversion.precio ?? inversion.precioBase;

            inversion.costoPromedio =
                guardadoInversion.costoPromedio ??
                inversion.precio;

            inversion.tiempo =
                guardadoInversion.tiempo || 0;

            inversion.historial =
                Array.isArray(guardadoInversion.historial) &&
                guardadoInversion.historial.length > 0
                    ? guardadoInversion.historial
                    : [inversion.precio];

            inversion.variacion =
                guardadoInversion.variacion || 0;

        });

        if (!Array.isArray(datos)) {

            gananciasInversiones =
                datos.gananciasInversiones || 0;

            gananciasRealizadas =
                datos.gananciasRealizadas || 0;

            operacionesMercado =
                datos.operacionesMercado || 0;

        }

    } catch (error) {

        console.error(
            "Error al cargar el mercado:",
            error
        );

    }

}


// ==================================================
// 18. SELECTOR DEL GRÁFICO
// ==================================================

const selectorGrafico =
    document.getElementById("selector-grafico");

if (selectorGrafico) {

    selectorGrafico.addEventListener("change", () => {

        dibujarGraficoMercado();

    });

}


// ==================================================
// 19. ACTUALIZAR GRÁFICO AL CAMBIAR TAMAÑO
// ==================================================

window.addEventListener("resize", () => {

    dibujarGraficoMercado();

});


// ==================================================
// 20. INICIAR MERCADO
// ==================================================

cargarInversiones();

actualizarTodoMercado();


// ==================================================
// 21. TEMPORIZADORES DEL MERCADO
// ==================================================

// Rendimientos cada segundo

setInterval(() => {

    procesarInversiones();

}, 1000);


// Fluctuaciones de precios cada 10 segundos

setInterval(() => {

    actualizarCotizaciones();

}, 10000);


// ==================================================
// INICIAR SISTEMA
// ==================================================

cargarInversiones();

crearInterfazInversiones();

setInterval(procesarInversiones, 1000);