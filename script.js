const botonAbrir = document.getElementById("abrirCalendario");
const bienvenida = document.getElementById("bienvenida");
const calendario = document.getElementById("calendario");
const contenedorDias = document.getElementById("dias");

const ventanaSorpresa = document.getElementById("ventanaSorpresa");
const cerrarSorpresa = document.getElementById("cerrarSorpresa");
const numeroSorpresa = document.getElementById("numeroSorpresa");
const tituloSorpresa = document.getElementById("tituloSorpresa");
const contenidoSorpresa = document.getElementById("contenidoSorpresa");

// CONTENIDO DE LOS DÍAS
const sorpresas = {

    1: {
        titulo: "Bienvenido a nuestro diciembre, Mailob 💌",

        texto: `Hola, mi amor.

Si estás leyendo esto es porque ya empezó diciembre, y yo no podía dejar que pasara este mes sin hacerte algo solo para ti.

Te hice este calendario por una razón bien simple: aunque vivimos cerquita, no vivimos juntos. Cada quien está en su casa, y hay días en los que no nos vemos. Pero yo quiero que cada día, aunque no estemos juntos, tú sepas que yo estoy ahí contigo.

Porque todos los días me acuerdo de ti, Mailob. Todos los días te llevo en mi pensamiento.

Quiero que cuando abras esto te sientas sorprendido, amado y bien consentido. Porque eres mi consentido, bueno, en realidad eres el único. Eres el único en mi corazón.

Y quiero que recuerdes algo: nosotros nos conocemos desde el kínder. Desde chiquitos fuimos compañeros y nunca platicamos, nunca socializamos, hasta que llegamos a noveno. Y mira dónde estamos ahora.

Antes de ser tu novia, fui tu amiga. Y eso es lo que más me gusta de nosotros, que tenemos una amistad bien bonita. Y aunque ahora somos novios, en el fondo de mi corazón yo siempre te voy a tener como todo: como mi amigo, como mi novio, como mi consejero, como todo lo que se pueda ser.

Así que bienvenido a nuestro diciembre. Cada día vas a tener un pedacito de mí.

Ábrelo todos los días, ¿oíste? No hagas trampa.

Te amo, mi blanquito bello.

❤️

Yensi

P.D. Si lloras, me mandas foto. Si no lloras, también.`
    }

};

// ABRIR CALENDARIO
botonAbrir.addEventListener("click", () => {
    bienvenida.hidden = true;
    calendario.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ABRIR UNA SORPRESA
function mostrarSorpresa(numero) {

    const sorpresa = sorpresas[numero];

    if (!sorpresa) {
        alert("¡Estamos preparando esta sorpresa! ❤️");
        return;
    }

    numeroSorpresa.textContent = "DÍA " + numero;

    tituloSorpresa.textContent = sorpresa.titulo;

    contenidoSorpresa.textContent = sorpresa.texto;

    calendario.hidden = true;
    ventanaSorpresa.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// CERRAR LA SORPRESA
cerrarSorpresa.addEventListener("click", () => {
    ventanaSorpresa.hidden = true;
    calendario.hidden = false;
});

// OBTENER FECHA DE HONDURAS
function obtenerFechaHonduras() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Tegucigalpa",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
}

// CREAR LOS 24 DÍAS
function crearCalendario() {

    contenedorDias.innerHTML = "";

    for (let numero = 1; numero <= 24; numero++) {

        const boton = document.createElement("button");

        boton.classList.add("dia");

        // MODO DE PRUEBA: TODOS LOS DÍAS ABIERTOS
        const desbloqueado = true;

        boton.textContent = numero;

        boton.addEventListener("click", () => {
            mostrarSorpresa(numero);
        });

        contenedorDias.appendChild(boton);
    }
}

crearCalendario();
// ANIMACIÓN PERMANENTE DE NIEVE Y CORAZONES

const capaAnimacion = document.createElement("div");
capaAnimacion.id = "capaAnimacion";
capaAnimacion.setAttribute("aria-hidden", "true");

document.body.appendChild(capaAnimacion);

for (let i = 0; i < 30; i++) {

    const particula = document.createElement("span");

    particula.classList.add("particula");

    // Combinar copitos y corazoncitos
    particula.textContent = i % 4 === 0 ? "♥" : "❄";

    if (i % 4 === 0) {
        particula.classList.add("corazon");
    } else {
        particula.classList.add("copito");
    }

    particula.style.left = Math.random() * 100 + "vw";
    particula.style.animationDuration = (7 + Math.random() * 10) + "s";
    particula.style.animationDelay = (-Math.random() * 15) + "s";
    particula.style.fontSize = (10 + Math.random() * 13) + "px";

    capaAnimacion.appendChild(particula);
}
