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
     },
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
    },
    10: {
            titulo: "Nuestra Historia ♥",
            html: `
                <div class="historia-dia">
                    <p class="historia-fecha">10 de enero ♥</p>

                    <div class="historia-grid">

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Nuestra primera foto</h3>
                                <img src="primer%20ftt.jpeg" alt="Nuestra primera foto juntos">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>Esta es una de las primeras fotos que nos tomamos juntos. Si no recuerdo mal, creo que fue la primera.

                            Recuerdo que ese día fui a encontrarte para que vinieras a mi casa. La verdad, estaba muy nerviosa, y creo que tú también lo estabas. Viniste, estuvimos platicando durante un buen rato y después te fuiste.

                            En ese entonces te veía solamente como un amigo, pero, sinceramente, siempre conseguías ponerme nerviosa. Me encantó aquella primera visita y hoy la recuerdo con muchísimo cariño.</p>
                        </details>

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Cuando me visitabas después del colegio</h3>
                                <img src="dsp%20colegio.jpeg" alt="Cuando me visitabas después del colegio">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>Para ese entonces ya teníamos más confianza y hablábamos mucho más. Siempre que podías, después de salir del colegio, pasabas a visitarme.

                            Charlábamos durante un buen rato y la verdad es que me encantaba que buscaras ese espacio para verme. Siempre me ponía nerviosa, y ¿sabes qué? Hasta el día de hoy lo sigues haciendo.

                            Me encantaba que, cuando tenías tiempo y oportunidad, eligieras venir a visitarme.</p>
                        </details>

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Una de nuestras primeras salidas</h3>
                                <img src="salida.jpeg" alt="Una de nuestras primeras salidas">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>No recuerdo exactamente cuál fue nuestra primera salida ni a dónde fuimos, pero sí recuerdo que esta fue una de las primeras veces que salimos y que ya éramos novios.

                            Creo que algunas de nuestras primeras salidas fueron aquí mismo, en Dos Caminos, aunque no sé si tengo fotografías de esos momentos. Pero esta foto representa una de esas primeras experiencias como pareja.

                            La disfruté muchísimo y, hasta el día de hoy, sigo disfrutando de tu compañía en cualquier momento y en cualquier lugar.</p>
                        </details>

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Nuestro primer 24 en tu casa</h3>
                                <img src="primer%20navidad.jpeg" alt="Nuestro primer 24 juntos">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>Podríamos decir que esta fue nuestra primera Navidad juntos. Primero estuvimos un rato en mi casa y después fuimos a la tuya.

                            Estuvimos platicando, riéndonos y divirtiéndonos como siempre. La verdad, pasé un momento muy bonito y regresé a mi casa súper contenta.

                            Aunque no pudimos pasar toda la noche juntos, guardo ese recuerdo con muchísimo cariño.</p>
                        </details>

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Nuestra primera salida de la ciudad</h3>
                                <img src="primer%20viaje.jpeg" alt="Nuestra primera salida de la ciudad">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>Desde que comenzamos a planear aquella salida estaba súper emocionada. Me costaba creer que íbamos a salir por varios días, que tendríamos una casa para nosotros y que podríamos disfrutar de nuestra compañía sin las prisas de siempre.

                            Y aunque no fueron literalmente 24/7 ni estuvimos toda la semana, fueron días que disfruté demasiado.

                            Ese 14 de octubre de 2026 se convirtió en una de las mejores experiencias para mí. Me encantó todo: cada momento, cada conversación y simplemente poder compartir esos días contigo. Fue muchísimo más bonito de lo que imaginaba.</p>
                        </details>

                        <details class="recuerdo-card">
                            <summary>
                                <h3>Y aquí seguimos…</h3>
                                <img src="continuamos.jpeg" alt="Y aquí seguimos juntos">
                                <span>♡ Toca para descubrir el recuerdo</span>
                            </summary>
                            <p>Y hoy, mientras abres esta fotografía, este 10 de diciembre de 2026, quiero que recuerdes que seguimos aquí.

                            Después de tantas etapas, tantas experiencias, tantas fotografías y tantos recuerdos, nuestra historia continúa escribiéndose.

                            Y espero, de todo corazón, que podamos seguir agregando muchísimas fotografías, aventuras y momentos a esta historia durante muchísimos años más.

                            Porque esta historia todavía tiene muchísimo por contar. ♥</p>
                        </details>

                    </div>

                    <p class="historia-final">Nuestra historia favorita sigue escribiéndose ♥</p>
                </div>
            `
        },
11: {
    titulo: "Cosas que sueño hacer a tu lado 💭❤️",
    html: `
        <div class="sobre-dia11">

            <details class="sobre-interactivo">
                <summary>
                    <div class="sobre-cerrado">
                        <div class="sobre-solapa"></div>
                        <span class="sello-corazon">♥</span>
                    </div>
                    <p class="instruccion-sobre">
                        Toca el sobre para descubrir tu carta 💌
                    </p>
                </summary>

                <div class="librito-carta">

                    <div class="pagina-librito activa" data-pagina="0">
                        <div class="decoracion-carta">✧ ♡ ✧</div>
                        <h2>Cosas que sueño hacer a tu lado</h2>

                        <p>Hay tantas cosas que sueño hacer a tu lado, Mailob.</p>

                        <p>Sueño con seguir celebrando muchos cumpleaños, muchas Navidades, muchos 10 de enero contigo.</p>

                        <p>Sueño con un día entero sin prisas, solo nosotros, riéndonos de tonterías, comiendo lo que nos gusta, y hablando de todo y de nada.</p>

                        <p>Pero también sueño cosas más grandes, cosas que sé que soñamos los dos como pareja.</p>

                        <div class="navegacion-carta">
                            <span>1 de 3</span>
                            <button onclick="cambiarPaginaCarta(1)">Siguiente →</button>
                        </div>
                    </div>

                    <div class="pagina-librito" data-pagina="1">
                        <div class="decoracion-carta">✧ ♡ ✧</div>

                        <p>Sueño con que cumplamos nuestras metas, que trabajemos duro para poder tener cosas propias, obviamente poder ser independientes.</p>

                        <p>Sueño con que el día que seamos independientes, seamos una sola persona, tú y yo, un equipo de verdad, apoyándonos en todo.</p>

                        <p>Sueño con tener una linda familia contigo.</p>

                        <p>Obviamente a mí me encantaría tener un bebé, un varoncito bello como tú, y yo sé que a ti también te encantaría tener a una niña, una niña colocha, rizada igual que yo.</p>

                        <div class="navegacion-carta">
                            <button onclick="cambiarPaginaCarta(0)">← Anterior</button>
                            <span>2 de 3</span>
                            <button onclick="cambiarPaginaCarta(2)">Siguiente →</button>
                        </div>
                    </div>

                    <div class="pagina-librito" data-pagina="2">
                        <div class="decoracion-carta">✧ ♡ ✧</div>

                        <p>Yo amaría andar peinando a esa niña, y sé que tú amarías andar cuidando a nuestro niño.</p>

                        <p>Creo que ambos soñamos con eso, con tener bebés que se parezcan a nosotros, que tengan lo mejor de los dos.</p>

                        <p>Sueño con verte cumplir tus metas y estar ahí aplaudiéndote, como siempre, y que tú también estés ahí para mí.</p>

                        <p>No sé si todos esos sueños se cumplan tal cual, pero si son contigo, yo ya soy feliz solo de imaginarlos. Porque contigo todo se siente posible.</p>

                        <div class="final-carta">
                            Ojalá todos esos sueños nos encuentren juntos. ♥
                        </div>

                        <div class="navegacion-carta">
                            <button onclick="cambiarPaginaCarta(1)">← Anterior</button>
                            <span>3 de 3</span>
                            <button onclick="cerrarCartaDia11()">Cerrar carta ♥</button>
                        </div>
                    </div>

                </div>
            </details>

        </div>
    `
},
    12: {
    titulo: "Un recuerdo que me gustaría volver a vivir 🤎",

    html: `
        <div class="postal-yojoa">

            <div class="sello-yojoa">
                ✈️ UN RECUERDO NUESTRO
            </div>

            <h2>Un lugar, mil recuerdos</h2>

            <p>Creo que uno de los recuerdos que me encantaría volver a vivir contigo es uno que vivimos hace poco, Mailob.</p>

            <p>Cuando viajamos, cuando salimos de la ciudad y fuimos al lado de Yojoa.</p>

            <p>Fue una experiencia súper linda. Pudimos convivir nosotros dos como pareja, solos, sin prisas, sin nadie más.</p>

            <p>Estuvimos como tú me decías, prácticamente como si estuviéramos en nuestra casa. Y sí, así lo sentí.</p>

            <p>Porque cuando yo estoy contigo, mi amor, yo me siento en casa. Me siento en el hogar que siempre deseo tener.</p>

            <p>Ese es un recuerdo que me encantaría volver a vivir, y no solo por un cierto tiempo, no solo por cuatro días, sino por toda la vida.</p>

            <p>Poder estar juntos así, poder despertar contigo todos los días, poder hacer cosas simples contigo, como cocinar, reírnos, dormirnos juntos, despertar juntos.</p>

            <p>Y sabes qué, hay otras cositas que me gustaría volver a vivir siempre y siempre, todas esas que solo tú y yo sabemos, que nos hacen sentir tan nosotros.</p>

            <p>Yojoa me quedó en el corazón, no solo por el lugar, sino porque ahí sentí que así sería nuestra vida juntos. Y yo quiero esa vida contigo, para siempre.</p>

            <div class="firma-yojoa">
                Con amor, para mi compañero de vida. ❤️
            </div>

        </div>
    `
},
    13: {
    titulo: "Rompecabezas de nuestra foto 🧩❤️",

    html: `
        <div class="reto-rompecabezas">

            <div class="piezas-decorativas">🧩 ♡ 🧩</div>

            <h2>¡Hoy te toca jugar, Mailob!</h2>

            <p>Hola mi amor, hoy te toca jugar.</p>

            <p>Te dejé nuestra foto partida en 24 piecitas y toda desordenada.</p>

            <div class="instruccion-rompecabezas">
                <span>♥ TU RETO DE HOY ♥</span>
                <p>Arma nuestra fotografía y descubre la sorpresa.</p>
            </div>

            <div class="marco-rompecabezas">
    <iframe
        src="https://www.jigsawplanet.com/?rc=play&amp;pid=179d23103653&amp;view=iframe"
        title="Nuestro rompecabezas"
        allowfullscreen
    ></iframe>
</div>

            <p>Cuando la armes, me mandas captura para ver si la armaste bien.</p>

            <div class="mensaje-rompecabezas">
                ¿Ves? Así encajamos tú y yo.

                <p>Al principio todo revuelto, pero cuando nos juntamos, todo tiene sentido.</p>
            </div>

            <div class="firma-rompecabezas">
                Eres mi pieza favorita, Mailob. Te amo. ❤️
            </div>

        </div>
    `
},
    14: {
    titulo: "Fotografía especial 📸🤎",

    html: `
        <div class="foto-especial">

            <div class="marco-foto-especial">
                <span class="detalle-foto">♡</span>
                <img
                    src="ft%20espcl.jpeg"
                    alt="Nuestro recuerdo en la hamaca"
                >
                <span class="pie-foto">Un ratito contigo ♥</span>
            </div>

            <div class="texto-foto-especial">
                <h2>Mis ratitos favoritos</h2>

                <p>Mira esta foto, Mailob.</p>

                <p>Me encanta cuando vienes a visitarme y nos sentamos en la hamaca a platicar.</p>

                <p>Nos sentamos y hablamos por horas, hablamos de todo y de nada, de cosas serias, de cosas tontas, de nuestros planes, de lo que nos pasó en el día, de todo.</p>

                <p>Y a veces ni sentimos cuando pasó el tiempo y ya es hora de que te vayas, y yo me quedo con ganas de que te quedes un ratito más.</p>

                <p>Me encantan esos ratitos porque no necesitamos hacer nada grande para estar bien. Solo estar ahí, cerquita, platicando, riéndonos, ya me hace sentir feliz y en paz.</p>

                <p>Esta foto es de uno de esos ratitos, y por eso es de mis favoritas. Porque así te ves cuando estás tranquilo conmigo, con esa sonrisita que tanto me gusta.</p>

                <p>Gracias por venir, por quedarte un ratito más siempre que puedes, por hacer que hasta lo más simple se sienta bonito contigo.</p>

                <p>Te quiero muchísimo, mi amor. Siempre vas a ser mi ratito favorito.</p>

                <div class="firma-foto-especial">
                    Con cariño, para ti. ♥
                </div>
            </div>

        </div>
    `
},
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

   contenidoSorpresa.innerHTML = sorpresa.html || sorpresa.texto;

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
function cambiarPaginaCarta(numero) {
    const paginas = document.querySelectorAll(".pagina-librito");

    paginas.forEach((pagina, indice) => {
        pagina.classList.toggle("activa", indice === numero);
    });
}

function cerrarCartaDia11() {
    const sobre = document.querySelector(".sobre-interactivo");

    if (sobre) {
        sobre.open = false;
    }
}
