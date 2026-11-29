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
     },.
    2: {
        titulo: "Desde chiquitos estábamos destinados 👧🏻👦🏻",
        texto: `Mira esta foto, Mailob.

Esta es del kínder, cuando teníamos como 5 o 6 años. Promoción 2011, Jardín de Niños Guadalupe López.

¿Y sabes qué es lo más loco? Que yo ni siquiera sabía que eras mi compañero en el kínder. Me vine a dar cuenta hasta que vi esta foto ya grande. O sea, estábamos en el mismo salón, en la misma foto, y ni nos pelábamos.

¿Quién iba a pensar que ese niño de la foto iba a ser el amor de mi vida?

Desde chiquitos ya estábamos destinados, solo que todavía no lo sabíamos. Dios ya nos tenía en la misma foto, solo faltaba que pasara el tiempo.

Y ahora míranos, de compañeros que ni se hablaban, a ser novios.

Te amo, mi compañerito desde el kínder.`
    },

    3: {
        titulo: "La chepia que nos hizo mejores amigos",
        texto: `Noveno, pandemia, clases virtuales, todo un desastre.

Yo descuidada, sin entregar tareas, y la profe me dice: "escríbale a Gerson, él tiene todo".

Y yo: "Ah ok, a Gerson, le voy a escribir" y le escribí.

"Hola, mira que la profe me dijo que te escribiera para que me ayudaras con esto..."

Y vos me pasaste LA chepia completa de todo el parcial. Me salvaste.

Y después de eso ya no te solté. Te seguí hablando, y hablando... hasta que te pregunté:
"¿Quieres ser mi mejor amigo?"

Y me dijiste que sí.

Y desde ahí, mejores amigos. Quién iba a decir que por una tarea íbamos a terminar siendo inseparables.

Gracias por la chepia, Mailob. Me pasaste las tareas y sin darte cuenta me ganaste para siempre.`
    },

    4: {
        titulo: "Foto 📸",
        texto: `Esta foto es de hace uuuuuh, la primera vez que viniste a mi casa y apenas empezábamos a ser amigos.

Y miranos ahora.

En ese momento yo no sabía que el chico que me pasó la chepia en noveno iba a terminar siendo mi persona favorita.

Gracias por esa primera visita, por esa foto toda borrosa, por esa época en la que apenas empezábamos y ya me hacías sentir tan bien.

Si pudiera, volvería a ese día solo para decirle a Mayte: "mira bien, ese es tu futuro".

Te quiero, Mi vida.`
    },

    5: {
        titulo: "5 cosas que me encantan de ti ❤️",
        texto: `1. Cómo me tratas.

Me tratas tan bonito, como si fuera lo más importante. Y eso me hace sentir tan querida.

2. Cómo me miras.

Esa mirada tuya que me pone nerviosa y a la vez me hace sentir en casa.

3. Cómo me escuchas.

Me escuchas de verdad, no solo por escuchar. Te importa lo que siento.

4. Tu cuerpo.

No sé cómo decirlo sin ponerme roja, pero me encanta todo de ti. Me encanta abrazarte.

5. Tú completo, como persona.

No es solo una cosa, eres tú entero. Todo lo que eres me encanta.

Eres mi persona favorita, Mailob.`
    },

    6: {
        titulo: "Nuestro primer beso 💋",
        texto: `Llevábamos bastante tiempo siendo amigos, pero por mensaje ya nos tratábamos como novios.

"Hola my love", "Hola mi amor", todo era coqueteo por mensaje.

Pero en persona no, en persona nos daban nervios.

Hasta ese día en mi casa.

Tú ya te ibas a despedir, hiciste como que me ibas a dar un abrazo y me robaste el beso.

Tú siempre dices que no me lo robaste, pero sí me lo robaste.

Y yo claramente te correspondí el beso, porque tenía demasiadas ganas de besarte ya.

Me puse súper, súper nerviosa. Y cuando te fuiste, yo quedé en las nubes.

Por fin nos habíamos besado.

Y a pesar de que llevemos bastante tiempo juntos, siempre me pongo nerviosa con tus besos y siempre los disfruto como si fuese el primero.

Te quiero, Amor.`
    },

    7: {
        titulo: "Tu canción 🎶",
        texto: `La verdad no tengo una canción súper favorita, no soy mucho para las canciones.

Pero si pudiera dedicarte una, sería esta.

Hay una canción que cuando la escucho, tú te me vienes a la mente.

"Querer Querernos" – Canserbero.

Cada vez que suena, pienso en nosotros, en lo que somos, en lo que queremos ser.

Te quiero.`
    },

    8: {
        titulo: "Carta de amor 💌",
        texto: `Ya no sé qué decirte, porque si me pongo a hablar de ti, de lo que siento por ti, no termino nunca.

Tú me haces sentir querida, me haces sentir amada, me haces sentir feliz, me haces sentir consentida, me haces sentir única. O sea, me haces sentir de todo.

Contigo aprendí lo que es sentirse en paz. Contigo aprendí que el amor no tiene que doler, que el amor también puede ser tranquilo, bonito, seguro.

Amo todo de ti. Amo cada parte de ti, amo cada palabra de ti, amo cada acción de ti. Amo cómo me hablas, cómo me miras, cómo me cuidas, cómo me haces reír incluso cuando no tengo ganas. Amo absolutamente todo de ti.

Para nosotros dos yo quiero un futuro. Un futuro de verdad. Una familia, un hogar, una vida juntos. O sea, todo lo posible lo quiero contigo. Quiero un futuro espectacularmente brillante contigo, quiero crecer contigo, quiero cumplir sueños contigo, quiero envejecer contigo.

Y te quiero agradecer, porque sinceramente tú llegaste a mi vida en uno de los peores momentos para mí.

Yo estaba pasando por depresión, por problemas en mi casa, por problemas personales, por problemas del pasado, de mi vida social, de mi niñez, de mi infancia. Venía arrastrando todo eso desde hace mucho tiempo, porque no tenía la suficiente confianza con nadie para contarle mis cosas. Me lo guardaba todo, me lo callaba todo.

Pero cuando tú llegaste, todo cambió. Contigo yo pude abrirme, pude decirte todo lo bueno y lo malo que me pasó, sin miedo a que me juzgaras, sin miedo a que te fueras.

Tú siempre estuviste ahí escuchándome, siempre me escuchaste, siempre me alentaste, siempre me dijiste que todo iba a estar bien, y me hiciste creerlo.

Y esa es una de las cosas que yo más amo de ti, porque tú viniste a sanar en mí algo que tú no rompiste. Viniste a curar en mí algo que tú no lastimaste. Viniste a curar todos mis males, a pesar de que tú no me habías hecho ningún daño.

Tú no tenías por qué quedarte, no tenías por qué aguantarme, no tenías por qué sanarme. Y aún así te quedaste.

Y eso siempre, siempre te lo voy a agradecer.

Gracias por llegar, gracias por quedarte, gracias por amarme así.

Te quiero, hoy y siempre.`
    },

    9: {
        titulo: "Una promesa ❤️",
        texto: `¿Qué te prometo?

Te prometo que siempre voy a estar. Que siempre voy a estar contigo, que nunca te voy a dejar, que siempre voy a cuidar tus sentimientos.

Yo sé que a veces mis acciones no son las mejores. A veces mi forma de ser, mi temperamento, mi mal humor, mis cambios de humor, yo sé que son demasiado difíciles.

Y yo trato, sinceramente día con día trato de mejorarlos, porque no quiero perderte. No quiero que por una mala acción mía, por un mal momento, por algún momento de enojo que yo esté pasando, tú lo vayas a tomar mal o lo vayas a tomar personal, o que yo llegue a decir algo que no quiero decir y tú lo tomes a mal.

No quiero que eso llegue a pasar. Yo trato de controlarme, trato de cambiar, trato de ser más cariñosa, más apegada, más sensible, de cambiar todo eso, porque sinceramente yo quiero estar contigo. Yo te amo demasiado.

Y una de las promesas que yo te puedo hacer es que jamás, jamás, jamás te voy a cambiar por nadie. Jamás en mi vida.

Después de ti, jamás va a haber una persona tan especial como tú. Sinceramente, con el corazón en la mano te digo que jamás llegaría a amar a nadie más con la fuerza y con la intensidad con la que te amo a ti.

Te quiero.`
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
