// ==========================================
// VARIABLES DEL JUEGO
// ==========================================

let nombres = ["", ""];

let respuestas = [[], []];

let puntos = [0, 0];

let preguntasSeleccionadas = [];

let jugadorCuestionario = 0;
let preguntaCuestionario = 0;

let rondaActual = 0;
let preguntaActualJuego = 0;

let jugadorInicial = 0;
let jugadorTurno = 0;

let retosDisponibles = {
    1: [],
    2: [],
    3: []
};

const TOTAL_RONDAS = 3;
const PREGUNTAS_POR_RONDA = 5;
const TOTAL_PREGUNTAS = 15;


// ==========================================
// BANCO DE 50 PREGUNTAS
// ==========================================

const bancoPreguntas = [

"¿Cuál es tu comida favorita?",
"¿Cuál es tu mayor miedo?",
"¿Cuál es tu sueño más grande?",
"¿Qué lugar te gustaría conocer?",
"¿Cuál es tu canción favorita?",
"¿Qué es lo que más te gusta de tu pareja?",
"¿Cuál fue tu primera impresión de mí?",
"¿Qué es lo que más te hace reír?",
"¿Cuál es tu película favorita?",
"¿Qué es lo que más te pone de mal humor?",
"¿Prefieres salir o quedarte en casa?",
"¿Cuál es tu mayor deseo?",
"¿Qué recuerdo de nuestra relación nunca olvidarías?",
"¿Qué parte de tu personalidad te gusta más?",
"¿Qué es lo que más valoras en una relación?",
"¿Qué detalle romántico te gustaría recibir?",
"¿Cuál es tu mayor inseguridad?",
"¿Qué actividad te gustaría hacer conmigo?",
"¿Qué es lo primero que notas en una persona?",
"¿Cuál ha sido tu momento más vergonzoso?",
"¿Qué te hace sentir amado o amada?",
"¿Qué es lo que más extrañas cuando no estamos juntos?",
"¿Qué apodo cariñoso te gusta?",
"¿Qué harías si tuvieras un día libre conmigo?",
"¿Cuál es tu plan perfecto para una cita?",
"¿Qué es lo que más te atrae de mí?",
"¿Qué tipo de besos te gustan más?",
"¿Qué te parece más romántico?",
"¿Qué situación te pone nervioso o nerviosa?",
"¿Qué te gustaría aprender conmigo?",
"¿Qué es lo que nunca perdonarías?",
"¿Cuál es tu mayor fantasía de viaje?",
"¿Qué te gustaría cambiar de tu rutina?",
"¿Qué te hace sentir especial?",
"¿Qué es lo más atrevido que has hecho por amor?",
"¿Qué tipo de caricias te gustan?",
"¿Qué canción dedicarías a nuestra relación?",
"¿Qué momento conmigo repetirías?",
"¿Qué te parece más atractivo de mi forma de ser?",
"¿Qué sorpresa te gustaría recibir?",
"¿Qué es lo que más te gusta de un abrazo?",
"¿Qué te hace sentir confianza?",
"¿Cuál sería tu escapada romántica ideal?",
"¿Qué te gustaría que hiciéramos más seguido?",
"¿Qué te parece más seductor en una persona?",
"¿Qué es lo que más disfrutas de estar conmigo?",
"¿Qué te gustaría experimentar en pareja?",
"¿Qué gesto mío te enamora?",
"¿Qué te gustaría que nunca cambiara entre nosotros?",
"¿Cómo describirías nuestra conexión en tres palabras?"

];


// ==========================================
// RETOS POR NIVEL
// ==========================================

const retos = {

1: [
"Beso lento de 10 segundos sin usar las manos",
"Besos suaves en el cuello, sin apuro.",
"Mirarse a los ojos 1 minuto sin hablar y sin reírse.",
"Mordidita MUY suave en el labio inferior, y parar.",
"Beso en la nuca.",
"Beso en la cintura por encima de la ropa.",
"Beso con los ojos cerrados, bien lento.",
"Acariciar la espalda por debajo de la camisa, sin subir más."
],

2: [
"Besos lentos bajando del cuello al pecho, por encima de la ropa.",
"Beso de 30 segundos sin despegar los labios.",
"Quitarse la camisa el uno al otro, despacio.",
"Besos en el pecho, despacio.",
"Besos en el ombligo.",
"Hacer un camino de besos del cuello al hombro y volver.",
"Juego de susurrar qué quieres que te haga, sin tocarse todavía.",
"Besos en todo el torso, bajando despacio."
],

3: [
"Vendale los ojos al otro y dale besos por todo el cuerpo",
"Hacerlo en la silla, uno sentado y el otro encima, besándose",
"Hacerlo de pie contra la pared, bien pegados.",
"Hacerlo en el suelo con cobijas, cambiando de posición durante 4 minutos.",
"Hacerlo en la cocina, de pie, solo abrazos y besos fuertes.",
"Besos lentos en la espalda, con mordiditas suaves.",
]

};


// ==========================================
// MEZCLAR ELEMENTOS
// ==========================================

function mezclar(lista) {

    let copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


// ==========================================
// MOSTRAR PANTALLAS
// ==========================================

function mostrar(id) {

    document.querySelectorAll(".pantalla").forEach(function(pantalla) {

        pantalla.classList.remove("activa");

    });

    document.getElementById(id).classList.add("activa");

}


// ==========================================
// PREPARAR RETOS SIN REPETICIONES
// ==========================================

function reiniciarRetos() {

    retosDisponibles = {
        1: mezclar(retos[1]),
        2: mezclar(retos[2]),
        3: mezclar(retos[3])
    };

}


function obtenerReto(nivel) {

    if (!retosDisponibles[nivel] ||
        retosDisponibles[nivel].length === 0) {

        return "¡Se terminaron los retos de este nivel!";

    }

    // Extrae el reto de la lista para que no vuelva a aparecer.
    return retosDisponibles[nivel].pop();

}


// ==========================================
// INICIO DEL JUEGO
// ==========================================

function comenzar() {

    let nombre1 = document.getElementById("jugador1").value.trim();

    let nombre2 = document.getElementById("jugador2").value.trim();

    if (nombre1 === "" || nombre2 === "") {

        alert("Debes ingresar los nombres de los dos jugadores.");

        return;

    }

    if (nombre1.toLowerCase() === nombre2.toLowerCase()) {

        alert("Por favor, ingresa dos nombres diferentes.");

        return;

    }

    nombres[0] = nombre1;
    nombres[1] = nombre2;

    // Seleccionar 15 preguntas diferentes.
    preguntasSeleccionadas =
        mezclar(bancoPreguntas).slice(0, TOTAL_PREGUNTAS);

    respuestas = [[], []];

    puntos = [0, 0];

    document.getElementById("nombrePuntos1").textContent = nombres[0];

    document.getElementById("nombrePuntos2").textContent = nombres[1];

    document.getElementById("nombreFinal1").textContent = nombres[0];

    document.getElementById("nombreFinal2").textContent = nombres[1];

    mostrar("instrucciones");

}


// ==========================================
// CUESTIONARIO
// ==========================================

function iniciarCuestionario() {

    jugadorCuestionario = 0;

    preguntaCuestionario = 0;

    mostrarCuestionario();

}


function mostrarCuestionario() {

    mostrar("cuestionario");

    document.getElementById("tituloCuestionario").textContent =
        "Responde: " + nombres[jugadorCuestionario];

    document.getElementById("numeroPregunta").textContent =
        "Pregunta " + (preguntaCuestionario + 1) + " de 15";

    document.getElementById("preguntaActual").textContent =
        preguntasSeleccionadas[preguntaCuestionario];

    document.getElementById("respuesta").value = "";

    document.getElementById("barraProgreso").style.width =
        ((preguntaCuestionario + 1) / TOTAL_PREGUNTAS * 100) + "%";

}


function guardarRespuesta() {

    let respuesta = document.getElementById("respuesta").value.trim();

    if (respuesta === "") {

        alert("Debes escribir una respuesta para continuar.");

        return;

    }

    respuestas[jugadorCuestionario][preguntaCuestionario] = respuesta;

    preguntaCuestionario++;

    if (preguntaCuestionario < TOTAL_PREGUNTAS) {

        mostrarCuestionario();

    } else {

        if (jugadorCuestionario === 0) {

            jugadorCuestionario = 1;

            preguntaCuestionario = 0;

            document.getElementById("mensajeCambio").textContent =
                "Ahora es el turno de " + nombres[1];

            mostrar("cambio");

        } else {

            mostrar("preparacion");

        }

    }

}


function continuarCuestionario() {

    mostrarCuestionario();

}


// ==========================================
// INICIAR LAS TRES RONDAS
// ==========================================

function comenzarJuego() {

    rondaActual = 0;

    preguntaActualJuego = 0;

    puntos = [0, 0];

    // Mezclar y preparar los retos para esta partida.
    reiniciarRetos();

    jugadorInicial = Math.floor(Math.random() * 2);

    jugadorTurno = jugadorInicial;

    actualizarPuntos();

    mostrarPreguntaJuego();

}


// ==========================================
// MOSTRAR PREGUNTAS
// ==========================================

function mostrarPreguntaJuego() {

    if (rondaActual >= TOTAL_RONDAS) {

        terminarJuego();

        return;

    }

    let numeroGlobal =
        rondaActual * PREGUNTAS_POR_RONDA + preguntaActualJuego;

    let nombresNiveles = [
        "💗 NIVEL COQUETO",
        "🔥 NIVEL ATREVIDO",
        "🌶️ NIVEL MUY HOT"
    ];

    document.getElementById("tituloRonda").textContent =
        "RONDA " + (rondaActual + 1) + " DE 3";

    document.getElementById("nivelRonda").textContent =
        nombresNiveles[rondaActual];

    document.getElementById("numeroPreguntaJuego").textContent =
        "Pregunta " + (preguntaActualJuego + 1) + " de 5";

    document.getElementById("turnoJugador").textContent =
        "Turno de " + nombres[jugadorTurno];

    document.getElementById("preguntaJuego").textContent =
        preguntasSeleccionadas[numeroGlobal];

    document.getElementById("respuestaAdivinada").value = "";

    document.getElementById("barraJuego").style.width =
        ((preguntaActualJuego + 1) / PREGUNTAS_POR_RONDA * 100) + "%";

    mostrar("juego");

}


// ==========================================
// COMPROBAR RESPUESTAS
// ==========================================

function normalizar(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,;:]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


function comprobarRespuesta() {

    let respuestaUsuario =
        document.getElementById("respuestaAdivinada").value.trim();

    if (respuestaUsuario === "") {

        alert("Escribe una respuesta antes de continuar.");

        return;

    }

    let pareja = jugadorTurno === 0 ? 1 : 0;

    let numeroGlobal =
        rondaActual * PREGUNTAS_POR_RONDA + preguntaActualJuego;

    let respuestaReal = respuestas[pareja][numeroGlobal];

    if (!respuestaReal) {

        alert("No se encontró la respuesta de tu pareja. Reinicia el juego.");

        return;

    }

    let acierto =
        normalizar(respuestaUsuario) === normalizar(respuestaReal);

    mostrar("resultadoRonda");

    if (acierto) {

        puntos[jugadorTurno]++;

        document.getElementById("tituloResultado").textContent =
            "🎉 ¡RESPUESTA CORRECTA!";
         "AHORA DISFRUTA CON TU PAREJA"

        document.getElementById("mensajeResultado").innerHTML =
            '<span class="correcto">¡Conoces muy bien a tu pareja!</span>';

        // Obtener un reto diferente y eliminarlo de la lista.
        let reto = obtenerReto(rondaActual + 1);

        document.getElementById("retoResultado").textContent =
            "🔥 RETO NIVEL " + (rondaActual + 1) + ": " + reto;

    } else {

        document.getElementById("tituloResultado").textContent =
            "😈 ¡NO LO LOGRASTE!";

        document.getElementById("mensajeResultado").innerHTML =
            '<span class="incorrecto">¡NO CONOCES TAN BIEN A TU PAREJA!</span>';

        document.getElementById("retoResultado").textContent =
            "No conseguiste el punto en esta pregunta. ¡Inténtalo en la siguiente!";

    }

    document.getElementById("respuestaCorrecta").textContent =
        "La respuesta de " + nombres[pareja] + " era: " + respuestaReal;

    actualizarPuntos();

}


// ==========================================
// ACTUALIZAR PUNTOS
// ==========================================

function actualizarPuntos() {

    document.getElementById("puntos1").textContent = puntos[0];

    document.getElementById("puntos2").textContent = puntos[1];

    document.getElementById("finalPuntos1").textContent = puntos[0];

    document.getElementById("finalPuntos2").textContent = puntos[1];

}


// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function siguientePregunta() {

    // Cambiar el turno del jugador.
    jugadorTurno = jugadorTurno === 0 ? 1 : 0;

    preguntaActualJuego++;

    if (preguntaActualJuego >= PREGUNTAS_POR_RONDA) {

        preguntaActualJuego = 0;

        rondaActual++;

    }

    if (rondaActual >= TOTAL_RONDAS) {

        terminarJuego();

    } else {

        mostrarPreguntaJuego();

    }

}


// ==========================================
// RESULTADO FINAL
// ==========================================

function terminarJuego() {

    mostrar("final");

    if (puntos[0] > puntos[1]) {

        document.getElementById("ganador").textContent =
            "🏆 ¡GANADOR/A: " + nombres[0] + "!";

    } else if (puntos[1] > puntos[0]) {

        document.getElementById("ganador").textContent =
            "🏆 ¡GANADOR/A: " + nombres[1] + "!";

    } else {

        document.getElementById("ganador").textContent =
            "❤️ ¡EMPATE! LOS DOS SE CONOCEN MUY BIEN.";

    }

    actualizarPuntos();

}
