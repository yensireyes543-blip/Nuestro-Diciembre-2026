// CONEXIÓN CON FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyBHcR5i77Yc7Oo1UWnFHC-Z40gt8e7Diw0",
    authDomain: "nuestro-diciembre-2026.firebaseapp.com",
    projectId: "nuestro-diciembre-2026",
    storageBucket: "nuestro-diciembre-2026.firebasestorage.app",
    messagingSenderId: "165182561106",
    appId: "1:165182561106:web:4b6a262674b8b1422bf88b"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();
const btnGoogle = document.getElementById("btnGoogle");
const estadoSesion = document.getElementById("estadoSesion");
const cerrarSesion = document.getElementById("cerrarSesion");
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
        <img
    src="KINDER.jpeg"
    alt="Nuestra fotografía del kinder"
    style="display:block; width:min(320px, 85%); max-height:360px; object-fit:contain; margin:20px auto; border-radius:14px; box-shadow:0 5px 16px rgba(0,0,0,0.18);"
>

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
        <img
    src="PRIMER.jpeg"
    alt="Nuestra primera fotografía"
    style="display:block; width:min(320px, 85%); max-height:360px; object-fit:contain; margin:20px auto; border-radius:14px; box-shadow:0 5px 16px rgba(0,0,0,0.18);"
>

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

Te quiero, Amor.

<img
    src="BESO.jpeg"
    alt="Nuestro primer beso"
    style="display:block; width:min(320px, 85%); max-height:360px; object-fit:contain; margin:20px auto; border-radius:14px; box-shadow:0 5px 18px rgba(0,0,0,0.18);"
>
`
    },

   7: {
    titulo: "Tu canción 🎶",
    texto: `
        <p>La verdad no tengo una canción súper favorita, no soy mucho para las canciones, pero hay una canción que cuando la escucho tú te me vienes a la mente.</p>

        <p>Si pudiera dedicarte una, sería esta.</p>

        <p style="text-align:center; font-weight:bold; margin-top:25px;">
            "Querer Querernos" - Canserbero.
        </p>

        <img
            src="cancionn.jpeg"
            alt="Nuestra canción: Querer Querernos"
            style="
                display:block;
                width: min(220px, 80%);
                height:auto;
                margin:20px auto;
                border-radius:14px;
                box-shadow:0 5px 16px rgba(0,0,0,0.18);
            "
        >

        <p>Cada vez que suena, pienso en nosotros, en lo que somos, en lo que queremos ser.</p>

        <p>Te quiero. ❤️</p>
    `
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
    15: {
    titulo: "Un sueño: viajar juntos y conocer lugares nuevos ✈️",
    html: `
        <div class="postal-viajes">
            <div class="sello-viajes">✈ VIAJE DE DOS ✈</div>

            <div class="decoracion-viajes">🌎 ✧ 🧳 ✧ 🌎</div>

            <h2>Mi compañero de aventuras</h2>

            <p>¿Sabes cuál es uno de mis sueños más bonitos, Mailob?</p>

            <p>Viajar contigo. Conocer lugares nuevos contigo.</p>

            <p>No importa si es lejos o cerquita, si es a la playa, a un pueblo, a una ciudad que nunca hemos visto, o solo a un lugar donde nunca hemos estado.</p>

            <p>Yo solo quiero que sea contigo.</p>

            <p>Quiero que nos perdamos juntos, que nos tomemos mil fotos, que probemos comida nueva, que nos riamos porque no sabemos dónde estamos, que nos cansemos de caminar y al final digamos "qué bonito estuvo".</p>

            <p>Quiero conocer el mundo contigo, poquito a poquito.</p>

            <p>Y que cada viaje sea un recuerdo nuevo de nosotros.</p>

            <p>Ojalá un día lo cumplamos, mi amor. Yo ya me imagino todos esos viajes a tu lado.</p>

            <div class="firma-viajes">
                Te quiero, mi compañero de viajes. ♥
            </div>
        </div>
    `
},

16: {
    titulo: "Carta de agradecimiento 🤎",
    html: `
        <div class="carta-agradecimiento">
            <div class="encabezado-carta">UNA CARTA PARA TI</div>

            <div class="adorno-carta">✧ ♡ ✧</div>

            <h2>Gracias por tanto, Mailob</h2>

            <p>Hoy solo quiero decirte gracias, Mailob. Gracias de verdad, desde mi corazón.</p>

            <p>Gracias por estar. Por quedarte. Por no irte cuando las cosas se pusieron difíciles.</p>

            <p>Gracias por escucharme, por escucharme de verdad, no solo por escuchar. Por dejar que te cuente todo lo bueno y lo malo, sin juzgarme, sin asustarte, sin irte.</p>

            <p>Gracias por tu paciencia. Porque a veces yo soy un montón, con mis emociones, con mis días buenos y mis días malos, y tú siempre estás ahí, con calma, con cariño, diciéndome que todo va a estar bien.</p>

            <p>Gracias por la forma tan bonita en la que me tratas. Por tratarme como si fuera lo más importante. Por hacerme sentir querida, amada, consentida, única. Por hacerme sentir que soy suficiente.</p>

            <p>Gracias por ser mi amigo primero. Porque antes de ser tu novia, fui tu amiga, y esa amistad es lo que más amo de nosotros. Gracias por esa chepia en noveno que nos hizo mejores amigos, ¿quién iba a decir que una tarea nos iba a unir para siempre?</p>

            <p>Gracias por cada mensaje, cada llamada, cada visita. Gracias por venir a verme, por sentarte conmigo en la hamaca a platicar por horas, de todo y de nada, hasta que ni sentimos que pasó el tiempo.</p>

            <p>Gracias por cada abrazo, cada beso y cada ratito juntos. Por ese primer beso que me robaste y que yo también quería tanto darte.</p>

            <p>Gracias por llegar a mi vida en uno de mis peores momentos y quedarte a sanar en mí cosas que tú no rompiste. Gracias por curar en mí cosas que tú no lastimaste. Gracias por no tener por qué quedarte y aun así quedarte.</p>

            <p>Gracias por hacerme reír incluso cuando no tengo ganas. Gracias por hacerme sentir en paz. Gracias por enseñarme que el amor también puede ser tranquilo, bonito y seguro.</p>

            <p>Gracias por ser mi amigo, mi novio, mi consejero, mi persona favorita, mi todo.</p>

            <p>De verdad, Mailob, no sabes lo agradecida que estoy de tenerte. No sabes lo mucho que le agradezco a Dios por habernos puesto en la misma foto desde el kínder, por habernos cruzado de nuevo y por habernos hecho novios.</p>

            <p>Gracias por ser tú. Gracias por amarme así. Gracias por existir.</p>

            <div class="firma-agradecimiento">
                Te quiero muchísimo, mi amor. Hoy, mañana y siempre. ♥
            </div>
        </div>
    `
},

17: {
    titulo: "Algo que no siempre te digo, pero quiero que sepas 💌",
    html: `
        <div class="diario-personal">
            <div class="etiqueta-diario">PÁGINAS DE MI CORAZÓN</div>

            <div class="adorno-diario">♡ ✧ ♡</div>

            <h2>Quiero que me conozcas de verdad</h2>

            <p>Hay cosas que no siempre te digo, Mailob. No porque no las sienta, sino porque a veces me da miedo decirlas. Me da miedo que no te gusten, que te asustes o que te canses.</p>

            <p>Pero hoy sí te lo quiero decir todo, porque quiero que me conozcas de verdad.</p>

            <p>Quiero que sepas de mis inseguridades y de mis celos. Esa parte de mí no es tan bonita, yo lo sé, pero también es algo en lo que quiero trabajar.</p>

            <p>A veces tengo mucho miedo. Miedo de perderte, miedo de que un día te canses, miedo de que todo esto tan bonito se acabe.</p>

            <p>A veces me cuesta manejar esos sentimientos. Puedo pensar demasiado las cosas, imaginar situaciones y sentir inseguridad cuando no sé qué está pasando. Sé que no siempre reacciono de la mejor manera y quiero aprender a expresar lo que siento sin lastimarte ni hacerte sentir limitado.</p>

            <p>Quiero aprender a confiar más, a hablar contigo cuando algo me preocupa y a recordar que los dos necesitamos nuestro espacio, nuestra tranquilidad y nuestra confianza.</p>

            <p>Y quiero que sepas por qué a veces soy así. No es porque no te tenga confianza a ti. Es porque a mí me cuesta demasiado confiar. No estoy acostumbrada a que una persona esté conmigo de verdad, no estoy acostumbrada a que una persona de verdad me ame, no estoy acostumbrada a confiar en una persona.</p>

            <p>Porque cuando yo puse mi confianza en una persona, salí demasiado lastimada. Nadie valoró mi confianza. Y por eso hoy en día me cuesta tanto.</p>

            <p>Pero a pesar de todo eso, yo no quiero que todo esto bonito se termine. Yo quiero quedarme contigo, quiero seguir construyendo esto contigo.</p>

            <p>Y quiero que sepas otra cosa que no te digo seguido, o que casi nunca te he dicho: te amo demasiado. Eres alguien muy importante en mi vida. Eres de mis primeros pensamientos cuando me levanto y de los últimos cuando me duermo.</p>

            <p>También quiero decirte que me encantaría que fuéramos más cariñosos. Más mimados, por mensaje y en persona. Cuando estamos juntos a veces trato de ser muy cariñosa, de hablarte de una forma mimada, pero siento que tal vez a ti no te gusta, no te agrada, no lo sé.</p>

            <p>Y por mensaje también me gustaría que fuéramos más mimados, pero no me atrevo a dar el primer paso porque no sé si a ti te gusta de verdad o no.</p>

            <p>Pero hoy sí me atrevo a decirte: a mí sí me gusta, a mí sí me encantaría. Yo quiero ser más mimada contigo y que tú también seas más mimado conmigo.</p>

            <p>Esto es lo que no siempre te digo, Mailob. Pero quiero que lo sepas, porque eres tú, y contigo quiero ser yo, completa, con lo bonito y con lo no tan bonito también.</p>

            <div class="firma-diario">
                Te amo, mi amor. Más de lo que te digo. ♥
            </div>
        </div>
    `
},
    18: {
    titulo: "Nuestros momentos espontáneos 📸♥",
    html: `
        <div class="album-dia18">

            <div class="portada-album" id="portadaAlbum18">
                <div class="adorno-album">✧ ♡ ✧</div>
                <p class="etiqueta-album">NUESTROS RECUERDOS</p>
                <h2>Nuestros momentos espontáneos</h2>
                <p>14 fotografías, muchos recuerdos y una historia bonita.</p>
                <div class="icono-album">📖</div>
                <button onclick="abrirAlbum18()">Abrir nuestro álbum ♥</button>
            </div>

            <div class="interior-album" id="interiorAlbum18" hidden>
                <p class="titulo-interior">Un pedacito de nosotros ♥</p>

                <div class="pagina-foto">
                    <span class="esquina-album">✧</span>
                    <img id="fotoAlbum18" src="1.jpeg"
                         alt="Nuestro recuerdo">
                    <span class="pie-album">Un recuerdo contigo ♥</span>
                </div>

                <div class="controles-album">
                    <button onclick="cambiarFotoAlbum18(-1)">← Anterior</button>
                    <span id="contadorAlbum18">1 / 14</span>
                    <button onclick="cambiarFotoAlbum18(1)">Siguiente →</button>
                </div>

                <p class="mensaje-album">
                    Estas son fotos que me encantan porque pasaron sin planearlas. ♥
                </p>
            </div>

        </div>
    `
},
    19: {
    titulo: "Reto: 10 preguntas 🎄",
    html: `
        <div class="reto-navideno19">
            <div class="decoracion-reto19">
                <span>✦</span> ❄ <span>✧</span>
                <p class="etiqueta-reto19">UN RETITO PARA NOSOTROS</p>
                <h2>Reto: 10 preguntas</h2>
                <p class="subtitulo-reto19">
                    Son 10 y me las contestas TODAS con la verdad. 
                    <span>♡</span>
                </p>
            </div>

            <div class="lista-preguntas19">

                <div class="pregunta19 rosa">
                    <span class="numero19">1</span>
                    <p>¿Qué es lo primero que se te viene a la mente cuando me ves arreglada o cuando me ves en pijamas?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <path d="M15 42 C2 25 18 8 34 17 C45 0 70 12 65 31 C83 44 61 59 44 53 C29 64 13 56 15 42Z" fill="#fff8f0" stroke="#9b5264" stroke-width="2"/>
                        <path d="M30 36 Q40 25 50 36 Q40 49 30 36Z" fill="#b8324c"/>
                    </svg>
                </div>

                <div class="pregunta19 dorado">
                    <span class="numero19">2</span>
                    <p>¿Qué tipo de beso mío te gusta más: uno en la frente, en la mejilla o en la boca?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <circle cx="29" cy="30" r="16" fill="#e8b18c" stroke="#654139" stroke-width="2"/>
                        <circle cx="53" cy="30" r="16" fill="#d99a7e" stroke="#654139" stroke-width="2"/>
                        <path d="M39 34 Q43 39 47 34" fill="none" stroke="#a43d50" stroke-width="3"/>
                        <path d="M39 9 Q46 0 53 9" fill="none" stroke="#a43d50" stroke-width="2"/>
                    </svg>
                </div>

                <div class="pregunta19 lila">
                    <span class="numero19">3</span>
                    <p>¿Qué es lo que más te gusta cuando me pongo celosa y te hablo mimada?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <path d="M40 55 C5 34 18 7 38 22 C57 4 76 31 40 55Z" fill="#d95b78" stroke="#80364e" stroke-width="2"/>
                        <circle cx="32" cy="32" r="2.5" fill="#542d36"/>
                        <circle cx="47" cy="32" r="2.5" fill="#542d36"/>
                        <path d="M34 40 Q40 46 46 40" fill="none" stroke="#542d36" stroke-width="2"/>
                    </svg>
                </div>

                <div class="pregunta19 verde">
                    <span class="numero19">4</span>
                    <p>¿Cuál sería el lugar más bonito o inesperado donde te gustaría darme un beso?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <path d="M40 54 C12 42 19 20 39 27 C48 10 67 24 40 54Z" fill="#b84a60" stroke="#743443" stroke-width="2"/>
                        <path d="M40 54 L40 63 M40 58 L25 50 M40 58 L54 48" stroke="#47724c" stroke-width="3" fill="none"/>
                        <path d="M25 50 Q13 42 20 36 Q30 36 40 58 M54 48 Q68 40 62 34 Q51 37 40 58" fill="#779b6d"/>
                    </svg>
                </div>

                <div class="pregunta19 azul">
                    <span class="numero19">5</span>
                    <p>¿Qué es lo que más te gusta de mis abrazos?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <circle cx="29" cy="22" r="12" fill="#bd896b" stroke="#67483c" stroke-width="2"/>
                        <circle cx="53" cy="22" r="12" fill="#e0b28d" stroke="#67483c" stroke-width="2"/>
                        <path d="M14 56 Q10 30 35 38 Q44 29 64 43 L69 58Z" fill="#a65b55" stroke="#67483c" stroke-width="2"/>
                        <path d="M31 44 Q42 55 53 43" fill="none" stroke="#fff0df" stroke-width="4"/>
                    </svg>
                </div>

                <div class="pregunta19 vino">
                    <span class="numero19">6</span>
                    <p>¿Cuál es tu recuerdo favorito de esos momentos en los que nos quedamos abrazaditos sin querer separarnos?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <rect x="17" y="5" width="47" height="55" rx="3" fill="#fffaf0" stroke="#7d3d4c" stroke-width="3" transform="rotate(-7 40 32)"/>
                        <rect x="24" y="13" width="34" height="31" fill="#e9d9c9" stroke="#c39a70"/>
                        <path d="M41 39 C25 29 32 17 41 25 C51 16 58 29 41 39Z" fill="#bd3e55"/>
                    </svg>
                </div>

                <div class="pregunta19 rosa">
                    <span class="numero19">7</span>
                    <p>¿Qué es lo que más te gusta de mi voz o de mi forma de hablarte?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <path d="M17 24 L17 43 Q17 49 24 49 L29 49 L29 57 L40 47 L52 47 Q59 47 59 40 L59 24 Q59 17 52 17 L24 17 Q17 17 17 24Z" fill="#f7d6df" stroke="#9b5264" stroke-width="2"/>
                        <path d="M30 34 Q35 25 40 34 Q45 43 50 34" fill="none" stroke="#a13f58" stroke-width="3"/>
                    </svg>
                </div>

                <div class="pregunta19 dorado">
                    <span class="numero19">8</span>
                    <p>Si tuviéramos un día completo solo para nosotros, ¿qué plan organizarías?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <rect x="13" y="12" width="54" height="44" rx="5" fill="#fff8e8" stroke="#8c6041" stroke-width="2"/>
                        <path d="M13 24 H67" stroke="#b54b58" stroke-width="9"/>
                        <path d="M26 7 V18 M53 7 V18" stroke="#8c6041" stroke-width="4"/>
                        <path d="M31 40 C24 32 38 29 40 38 C44 29 57 34 40 47Z" fill="#bd435b"/>
                    </svg>
                </div>

                <div class="pregunta19 verde">
                    <span class="numero19">9</span>
                    <p>¿Qué cosa romántica has querido hacer conmigo, pero todavía no te has atrevido?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <rect x="12" y="15" width="56" height="39" rx="4" fill="#fff8ef" stroke="#527052" stroke-width="2"/>
                        <path d="M13 18 L40 39 L67 18" fill="none" stroke="#527052" stroke-width="2"/>
                        <path d="M40 35 C29 27 35 20 40 27 C47 19 53 28 40 35Z" fill="#b73d56"/>
                    </svg>
                </div>

                <div class="pregunta19 azul">
                    <span class="numero19">10</span>
                    <p>Si pudieras pedirme tres cosas para hacerte feliz en un día, ¿qué me pedirías?</p>
                    <svg viewBox="0 0 80 65" aria-hidden="true">
                        <path d="M18 36 C3 19 23 8 32 24 C41 8 59 19 44 36 L31 49Z" fill="#b83e55" stroke="#743443" stroke-width="2"/>
                        <path d="M48 42 C38 31 51 22 57 33 C65 22 76 31 65 43 L57 53Z" fill="#d66b78" stroke="#743443" stroke-width="2"/>
                    </svg>
                </div>
            </div>

            <div class="cierre-reto19">
                <span>✦</span>
                <p>Contéstame por WhatsApp una por una. Y quiero respuestas sinceras. ♥</p>
                <span>❄</span>
            </div>

            <div class="adorno-inferior19">✧  🎄  ✧  ❄  ✧</div>
        </div>
    `
},
   20: {
    titulo: "Un cupón especial para ti 🎟️",
    html: `
        <div class="dia20-cupon">

            <div class="encabezado-cupon20">
                <div>✦ ❄ 🎄 ❄ ✦</div>
                <p class="numero-dia20">DÍA 20</p>
                <h2>UN CUPÓN ESPECIAL</h2>
                <p>Rasca tu cupón para descubrir la sorpresa ♥</p>
            </div>

            <div class="marco-cupon20">
                <div class="decoracion-cupon20">🎀</div>

                <div class="contenido-cupon20">
                    <div class="adorno-superior20">♡ ✦ ♡</div>
                    <p class="texto-cupon20">CUPÓN VÁLIDO PARA</p>
                    <h2>RECLAMAR UNA FOTO</h2>
                    <p class="texto-cupon20">Como tú quieras 😉🔥</p>
                    <div class="linea-cupon20">✧ ───── ♥ ───── ✧</div>
                    <p class="fecha-cupon20">
                        Válido solamente el<br>
                        <strong>20 de diciembre de 2026</strong>
                    </p>
                    <div class="adorno-inferior-cupon20">♥ ✧ ♥</div>
                </div>

                <canvas id="raspaCanvas20"></canvas>
            </div>

            <p class="instruccion-raspa20" id="instruccionRaspa20">
                Mantén presionado el clic y arrastra el mouse sobre el cupón.
            </p>

            <div class="pie-cupon20">🎄 ✦ ❄ ✦ 🎄</div>
        </div>
    `
},
    21: {
    titulo: "Lo que siento cuando escucho tu voz 💌",
    html: `
        <div class="dia21-carta">

            <div class="encabezado-dia21">
                <span>✦ ❄ 🎄 ❄ ✦</span>
                <p>DÍA 21</p>
                <h2>Una cartita para ti</h2>
                <p>Hay algo que quiero que leas...</p>
            </div>

            <div class="escena-sobre21" id="escenaSobre21">

                <div class="carta-salida21" id="cartaSalida21">
                    <div class="papel-carta21">

                        <div class="decoracion-carta21">✧ ♥ ✧</div>

                        <h2>Lo que siento cuando escucho tu voz</h2>

                        <p>Mailob, no sé si te das cuenta, pero cuando me hablas me pasa algo raro.</p>

                        <p>Se me acelera el corazón, me pongo nerviosa y a la vez me siento en paz. Como si con solo tu voz todo lo malo se me olvidara.</p>

                        <p>Me gusta cómo me hablas, cómo me dices mi niña, cómo me haces reír aunque esté enojada.</p>

                        <p>Si pudiera, me quedaría escuchándote toda la noche, solo por escucharte.</p>

                        <p>¿Sabes qué siento yo cuando me hablas? Que soy tu favorita.</p>

                        <p class="final-carta21">TE AMOOOOOOOOOOOOOOOO ❤️</p>

                        <div class="adorno-final21">🎧 ♡ 🎄</div>

                    </div>
                </div>

                <div class="sobre21">
                    <div class="parte-trasera21"></div>
                    <div class="solapa21"></div>
                    <div class="frente-sobre21"></div>
                    <div class="sello-sobre21">♥</div>
                    <div class="lazo-sobre21">🎀</div>
                </div>

            </div>

            <button class="boton-abrir21" onclick="abrirCarta21()">
                ♥ Abrir mi cartita ♥
            </button>

            <button class="boton-cerrar21" onclick="cerrarCarta21()" style="display:none;">
                ↩ Volver a cerrar el sobre
            </button>

            <p class="instruccion-dia21">
                Tengo algo bonito que decirte... ♥
            </p>

            <div class="decoracion-inferior21">✧ 🎄 ❄ ♥ ❄ 🎄 ✧</div>

        </div>
    `
},
    22: {
    titulo: "Una sorpresa para ti, mi amor 💌",
    html: `
        <div class="dia22-carta">

            <div class="encabezado-dia22">
                <span>✦ 🎄 ❄ 🎄 ✦</span>
                <p>DÍA 22</p>
                <h2>Una sorpresa para ti</h2>
                <p>Hay algo que quiero contarte...</p>
            </div>

            <div class="escena-sobre22" id="escenaSobre22">

                <div class="carta-salida22" id="cartaSalida22">
                    <div class="papel-carta22">

                        <div class="adorno-carta22">✧ ♥ ✧</div>

                        <h2>Una cartita para ti</h2>

                        <p><strong>Hola mi amor:</strong></p>

                        <p>Aquí va un video bien bonito que te hice con todo mi amor, pero esta página necia no me dejó subirlo porque pesaba mucho.</p>

                        <p>Así que cuando veas esto, escríbeme y dime: «Amor, pásame el video del día 22» y yo te lo mando al instante solo para ti.</p>

                        <p class="despedida-carta22">
                            Te amo, mi blanquito bello. ❤️
                        </p>

                        <p class="firma-carta22">De Yensi</p>

                        <div class="adorno-final22">🎄 ♥ 🎀</div>

                    </div>
                </div>

                <div class="sobre22">
                    <div class="parte-trasera22"></div>
                    <div class="frente-sobre22"></div>
                    <div class="solapa22"></div>
                    <div class="sello-sobre22">♥</div>
                    <div class="lazo-sobre22">🎀</div>
                </div>

            </div>

            <button class="boton-abrir22" onclick="abrirCarta22()">
                ♥ Abrir mi cartita ♥
            </button>

            <button class="boton-cerrar22" onclick="cerrarCarta22()" style="display:none;">
                ↩ Volver a cerrar
            </button>

            <p class="instruccion-dia22">
                Tengo una sorpresa preparada especialmente para ti. ♥
            </p>

            <div class="decoracion-inferior22">✧ ❄ 🎄 ♥ 🎄 ❄ ✧</div>

        </div>
    `
},
    23: {
    titulo: "¡La Navidad se acerca! 🎄",
    html: `
        <div class="dia23-cuenta">

            <div class="encabezado-dia23">
                <span>✦ ❄ 🎄 ❄ ✦</span>
                <p>DÍA 23</p>
                <h2>¡La Navidad se acerca!</h2>
                <p>Cada segundo nos acerca más... ♥</p>
            </div>

            <div class="reloj-navideno23">

                <h3>FALTA PARA NAVIDAD</h3>

                <div class="contador23">

                    <div class="unidad-tiempo23">
                        <span id="dias23">00</span>
                        <p>DÍAS</p>
                    </div>

                    <div class="unidad-tiempo23">
                        <span id="horas23">00</span>
                        <p>HORAS</p>
                    </div>

                    <div class="unidad-tiempo23">
                        <span id="minutos23">00</span>
                        <p>MINUTOS</p>
                    </div>

                    <div class="unidad-tiempo23">
                        <span id="segundos23">00</span>
                        <p>SEGUNDOS</p>
                    </div>

                </div>

                <p class="fecha-navidad23">
                    ✦ 24 DE DICIEMBRE DE 2026 ✦
                </p>

            </div>

            <div class="mensaje-final23">
                <span>🎄 ✧ ♥ ✧ 🎄</span>
                <h2>Ya casi, ya casi nos vemos mi amor.</h2>
                <div class="regalo23">🎁</div>
                <p>Mañana se abre la última ventanita.</p>
            </div>

            <div class="adorno-inferior23">
                ✧ ❄ 🎄 ♥ 🎄 ❄ ✧
            </div>

        </div>
    `
},
    24: {
    titulo: "¡Feliz Navidad, mi amor! 🎄❤️",
    html: `
        <div class="dia24-navidad">

            <div class="decoracion-dia24">
                ✦ ❄ 🎄 ❄ ✦
            </div>

            <p class="etiqueta-dia24">24 DE DICIEMBRE</p>
            <h2>Feliz Navidad, mi persona favorita</h2>

            <p class="intro-dia24">
                Tengo una última cosita preparada para ti...
            </p>

            <div class="escena-sobre24">

                <div class="sobre24" id="sobre24">
                    <div class="sobre24-solapa"></div>
                    <div class="sobre24-cuerpo"></div>
                    <div class="sello24">♥</div>
                    <p class="texto-sobre24">
                        Para mi persona favorita
                    </p>
                </div>

                <button class="boton-abrir24"
                    onclick="abrirCarta24()">
                    Abrir mi última carta ❤️
                </button>

            </div>

            <div class="pergamino24" id="pergamino24">

                <div class="pergamino-contenido24">
                    <div class="adorno-carta24">✦ ❄ ♥ ❄ ✦</div>

                    <div class="texto-carta24">

                        <h2>¡FELIZ NAVIDAD, MAILOB!</h2>

                        <p>Y llegamos al último día… ¡A nuestra última ventanita! 🥹</p>

                        <p>Primero que nada, quiero darte las gracias. Gracias por haber abierto cada uno de estos 24 días, por dedicar un ratito de tu tiempo a leerme, por acompañarme en esta pequeña aventura que preparé con tanto amor para ti.</p>

                        <p>No sé si te imaginas cuánto cariño hay detrás de cada fotografía, cada carta, cada pregunta, cada recuerdo y cada sorpresa. En cada ventanita intenté regalarte un pedacito de nosotros, recordarte momentos que hemos vivido, contarte cosas que quizás no te digo todos los días y, sobre todo, hacerte sentir lo importante que eres para mí.</p>

                        <p>Este calendario fue mi manera de estar cerquita de ti durante diciembre, incluso en esos días en los que no podíamos vernos. Quería que tuvieras algo mío para abrir cada día, algo que te recordara que hay alguien que piensa en ti, que te quiere muchísimo y que disfruta tenerte en su vida.</p>

                        <h3>Y ahora sí, mi amor… ¡FELIZ NAVIDAD! 🎄❤️</h3>

                        <p><strong>Si estás leyendo esto antes de que nos veamos</strong>, quiero que sepas que tengo muchísimas ganas de verte. Espero que cuando llegue ese momento podamos pasarla súper bonito, que nos riamos, que disfrutemos juntos y que podamos guardar otro recuerdo lindo de nosotros. Quiero darte un abrazo de esos que no quiero terminar, llenarte de besitos y, por supuesto, preguntarte si te gustó mi calendario. JAJAJA.</p>

                        <p>Y, por cierto, tengo una sorpresita para ti. Hay algo que te voy a dar cuando nos veamos. Espero que te guste muchísimo. Es algo que en algún momento mencionaste, y yo, que tengo buena memoria para esas cositas tuyas, traté de conseguirlo. Así que tendrás que esperar a verme para descubrir qué es. Espero que te guste, mi amor. ❤️</p>

                        <p><strong>Pero si estás leyendo esto después de habernos visto</strong>, espero que hayas disfrutado tanto como yo nuestra Navidad, que te hayas sentido querido, consentido y feliz. Espero que mi compañía haya sido uno de tus regalitos favoritos de este día.</p>

                        <p>Y también espero que te haya gustado la sorpresa que te preparé y que ya tuviste oportunidad de descubrir. La conseguí pensando en ti, recordando eso que alguna vez mencionaste, y de verdad espero haber acertado. ❤️</p>

                        <p>Y quiero que sepas algo: más allá de los regalos, las fechas especiales y todas las sorpresas, para mí lo más bonito siempre será poder compartir momentos contigo.</p>

                        <p>Gracias por estos 24 días, por todos los recuerdos que ya tenemos y por los que todavía nos faltan por crear. Gracias por ser parte de mi vida, por ser mi amigo, mi novio y esa persona con la que me encanta compartir hasta las cosas más sencillas.</p>

                        <p>Ojalá esta sea una de muchísimas Navidades que podamos celebrar juntos. Que nos queden muchos diciembres, muchos abrazos, muchas fotografías, muchas risas y muchísimos motivos para seguir eligiéndonos.</p>

                        <p>Y si algún día vuelves a abrir este calendario, quiero que recuerdes lo bonito que fue nuestro diciembre de 2026 y todo el amor con el que preparé cada uno de estos días.</p>

                        <h3>Te amo, mi blanquito bello. Feliz Navidad, mi amor. ❤️</h3>

                        <p>Con muchísimo cariño,</p>
                        <h3>Tu Yensi. 💌</h3>

                        <p class="posdata24">P. D. Ahora sí, se acabó el calendario. Ya no hay más ventanitas escondidas… aunque todavía me quedan muchísimas cosas bonitas por vivir contigo. 😘</p>

                    </div>

                    <div class="final-dia24">
                        <span>✦ ❄ ♥ ❄ ✦</span>
                        <h2>Fin de nuestro diciembre, pero no de nuestra historia. ❤️</h2>
                    </div>
                </div>

            </div>

            <div class="adorno-inferior24">🎄 ✧ ♥ ✧ 🎄</div>

        </div>
    `
},
};

// ABRIR CALENDARIO
botonAbrir.addEventListener("click", () => {
    bienvenida.hidden = true;
    document.getElementById("acceso").hidden = false;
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

    // Identificar el día que está abierto
    window.diaSorpresaActual = numero;
    
    cargarInteracciones(numero);
    
    mostrarComentarios(numero);
    
    mostrarBotonesReaccion(numero);
    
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

// DESBLOQUEO AUTOMÁTICO POR FECHA - HONDURAS
const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Tegucigalpa",
    year: "numeric",
    month: "numeric",
    day: "numeric"
}).formatToParts(new Date());

const anio = Number(partes.find(p => p.type === "year").value);
const mes = Number(partes.find(p => p.type === "month").value);
const dia = Number(partes.find(p => p.type === "day").value);

let diaActual = 0;

if (anio > 2026 || (anio === 2026 && mes > 12)) {
    diaActual = 24;
} else if (anio === 2026 && mes === 12) {
    diaActual = dia;
}

const desbloqueado = new Date().getMonth() === 11 && numero <= diaActual;
boton.textContent = numero;

if (!desbloqueado) {
    boton.classList.add("bloqueado");
}

boton.addEventListener("click", () => {
    if (!desbloqueado) {
        alert("Todavía no, mi amor. ❤️ Esta sorpresita se abrirá cuando llegue su día. ¡Tené paciencia!");
        return;
    }
registrarDiaAbierto(numero);
actualizarAvance();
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
let fotoActualAlbum18 = 1;

function abrirAlbum18() {
    fotoActualAlbum18 = 1;

    document.getElementById("portadaAlbum18").hidden = true;
    document.getElementById("interiorAlbum18").hidden = false;

    actualizarFotoAlbum18();
}

function cambiarFotoAlbum18(direccion) {
    fotoActualAlbum18 += direccion;

    if (fotoActualAlbum18 > 14) {
        fotoActualAlbum18 = 1;
    }

    if (fotoActualAlbum18 < 1) {
        fotoActualAlbum18 = 14;
    }

    actualizarFotoAlbum18();
}

function actualizarFotoAlbum18() {
    const foto = document.getElementById("fotoAlbum18");
    const contador = document.getElementById("contadorAlbum18");

    if (foto && contador) {
        foto.src = fotoActualAlbum18 + ".jpeg";
        contador.textContent = fotoActualAlbum18 + " / 14";
    }
}
function prepararRaspa20() {
    const canvas = document.getElementById("raspaCanvas20");

    if (!canvas || canvas.dataset.preparado === "si") return;

    const rect = canvas.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) {
        requestAnimationFrame(prepararRaspa20);
        return;
    }

    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const degradado = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    degradado.addColorStop(0, "#999999");
    degradado.addColorStop(0.5, "#eeeeee");
    degradado.addColorStop(1, "#999999");

    ctx.fillStyle = degradado;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.font = "bold 22px Georgia";
    ctx.fillText("RASCA AQUÍ", rect.width / 2, rect.height / 2 - 8);

    ctx.font = "14px Georgia";
    ctx.fillText("✦ Tu sorpresa está escondida ✦", rect.width / 2, rect.height / 2 + 22);

    canvas.dataset.preparado = "si";

    let raspando = false;

    function raspar(e) {
        if (!raspando || canvas.dataset.descubierto === "si") return;

        const r = canvas.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();

        comprobarRaspa20(ctx, canvas);
    }

    canvas.addEventListener("pointerdown", (e) => {
        raspando = true;
        canvas.setPointerCapture(e.pointerId);
        raspar(e);
    });

    canvas.addEventListener("pointermove", raspar);
    canvas.addEventListener("pointerup", () => raspando = false);
    canvas.addEventListener("pointercancel", () => raspando = false);
}

function comprobarRaspa20(ctx, canvas) {
    if (canvas.dataset.descubierto === "si") return;

    const datos = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ).data;

    let transparentes = 0;

    for (let i = 3; i < datos.length; i += 4) {
        if (datos[i] < 100) transparentes++;
    }

    const porcentaje = transparentes / (datos.length / 4);

    if (porcentaje > 0.45) {
        canvas.dataset.descubierto = "si";
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";

        const instruccion = document.getElementById("instruccionRaspa20");

        if (instruccion) {
            instruccion.textContent = "¡SORPRESA DESCUBIERTA! ❤️🎄";
        }
    }
}

const observadorRaspa20 = new MutationObserver(() => {
    const canvas = document.getElementById("raspaCanvas20");

    if (canvas && canvas.dataset.preparado !== "si") {
        prepararRaspa20();
    }
});

observadorRaspa20.observe(document.body, {
    childList: true,
    subtree: true
});
function abrirCarta21() {
    const escena = document.getElementById("escenaSobre21");
    const botonAbrir = document.querySelector(".boton-abrir21");
    const botonCerrar = document.querySelector(".boton-cerrar21");
    const instruccion = document.querySelector(".instruccion-dia21");

    if (!escena) return;

    escena.classList.add("sobre-abierto21");

    botonAbrir.style.display = "none";
    botonCerrar.style.display = "inline-block";

    instruccion.textContent = "Una cartita escrita especialmente para ti. ♥";
}

function cerrarCarta21() {
    const escena = document.getElementById("escenaSobre21");
    const botonAbrir = document.querySelector(".boton-abrir21");
    const botonCerrar = document.querySelector(".boton-cerrar21");
    const instruccion = document.querySelector(".instruccion-dia21");

    if (!escena) return;

    escena.classList.remove("sobre-abierto21");

    botonCerrar.style.display = "none";
    botonAbrir.style.display = "inline-block";

    instruccion.textContent = "Tengo algo bonito que decirte... ♥";
}
function abrirCarta22() {
    const escena = document.getElementById("escenaSobre22");
    const botonAbrir = document.querySelector(".boton-abrir22");
    const botonCerrar = document.querySelector(".boton-cerrar22");
    const instruccion = document.querySelector(".instruccion-dia22");

    if (!escena) return;

    escena.classList.add("sobre-abierto22");

    botonAbrir.style.display = "none";
    botonCerrar.style.display = "inline-block";

    instruccion.textContent = "Esta cartita está hecha especialmente para ti. ♥";
}

function cerrarCarta22() {
    const escena = document.getElementById("escenaSobre22");
    const botonAbrir = document.querySelector(".boton-abrir22");
    const botonCerrar = document.querySelector(".boton-cerrar22");
    const instruccion = document.querySelector(".instruccion-dia22");

    if (!escena) return;

    escena.classList.remove("sobre-abierto22");

    botonCerrar.style.display = "none";
    botonAbrir.style.display = "inline-block";

    instruccion.textContent = "Tengo una sorpresa preparada especialmente para ti. ♥";
}
let intervaloCuenta23 = null;

function actualizarCuenta23() {
    const dias = document.getElementById("dias23");
    const horas = document.getElementById("horas23");
    const minutos = document.getElementById("minutos23");
    const segundos = document.getElementById("segundos23");

    if (!dias || !horas || !minutos || !segundos) return;

    const fechaNavidad = new Date(2026, 11, 24, 0, 0, 0);
    const ahora = new Date();

    let diferencia = fechaNavidad.getTime() - ahora.getTime();

    if (diferencia < 0) diferencia = 0;

    const diasRestantes = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horasRestantes = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutosRestantes = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundosRestantes = Math.floor((diferencia / 1000) % 60);

    dias.textContent = String(diasRestantes).padStart(2, "0");
    horas.textContent = String(horasRestantes).padStart(2, "0");
    minutos.textContent = String(minutosRestantes).padStart(2, "0");
    segundos.textContent = String(segundosRestantes).padStart(2, "0");
}

function iniciarCuenta23() {
    const contador = document.getElementById("dias23");

    if (!contador) return;

    actualizarCuenta23();

    if (intervaloCuenta23) {
        clearInterval(intervaloCuenta23);
    }

    intervaloCuenta23 = setInterval(actualizarCuenta23, 1000);
}
const observadorCuenta23 = new MutationObserver(() => {
    if (
        document.getElementById("dias23") &&
        !intervaloCuenta23
    ) {
        iniciarCuenta23();
    }
});

observadorCuenta23.observe(document.body, {
    childList: true,
    subtree: true
});
function abrirCarta24() {
    const sobre = document.getElementById("sobre24");
    const pergamino = document.getElementById("pergamino24");

    if (!sobre || !pergamino) return;
    if (sobre.classList.contains("abierto")) return;

    sobre.classList.add("abierto");

    crearColochitos24();

    setTimeout(() => {
        pergamino.classList.add("desenrollado");
    }, 900);
}

function crearColochitos24() {
    const escena = document.querySelector(".escena-sobre24");

    if (!escena || escena.dataset.colochitos === "listos") return;

    escena.dataset.colochitos = "listos";

    for (let i = 0; i < 10; i++) {
        const colocho = document.createElement("span");

        colocho.className = "colochito24";
        colocho.textContent = "〰";
        colocho.setAttribute("aria-hidden", "true");

        escena.appendChild(colocho);
    }
}
// ======================================
// CONTADOR DE AVANCE - NUESTRO DICIEMBRE
// ======================================

async function registrarDiaAbierto(numero) {
    let diasAbiertos = JSON.parse(
        localStorage.getItem("diasAbiertos") || "[]"
    );

    if (!diasAbiertos.includes(numero)) {
        diasAbiertos.push(numero);

        localStorage.setItem(
            "diasAbiertos",
            JSON.stringify(diasAbiertos)
        );
    }

    if (auth.currentUser) {
        try {
            await db.collection("PROGRESO")
                .doc("GERSON")
                .update({
                    DIAS_ABIERTOS: firebase.firestore.FieldValue.arrayUnion(numero)
                });
        } catch (error) {
            console.error("Error guardando el progreso:", error);
        }
    }
}

function actualizarAvance() {
    const diasAbiertos = JSON.parse(
        localStorage.getItem("diasAbiertos") || "[]"
    );

    const abiertos = diasAbiertos.length;
    const pendientes = 24 - abiertos;
    const porcentaje = Math.round((abiertos / 24) * 100);

    document.getElementById("diasAbiertos").textContent = abiertos;

    document.getElementById("diasPendientes").textContent = pendientes;

    document.getElementById("sorpresasDescubiertas").textContent = abiertos;

    document.getElementById("porcentajeAvance").textContent = porcentaje + "%";

    document.getElementById("textoProgreso").textContent =
        abiertos + " de 24 días";

    document.getElementById("barraProgreso").style.width =
        porcentaje + "%";
}

// Mostrar el progreso al cargar la página
actualizarAvance();


// INICIO DE SESIÓN CON GOOGLE

btnGoogle.addEventListener("click", async () => {
    try {
        const proveedor = new firebase.auth.GoogleAuthProvider();
        await auth.signInWithPopup(proveedor);
    } catch (error) {
        document.getElementById("estadoSesion").textContent =
            "Error al iniciar sesión: " + error.message;
    }
});

// CERRAR SESIÓN

cerrarSesion.addEventListener("click", async () => {
    try {
        await auth.signOut();
        calendario.hidden = true;
        document.getElementById("acceso").hidden = true;
        bienvenida.hidden = false;
    } catch (error) {
        document.getElementById("estadoSesion").textContent =
            "Error al cerrar sesión.";
    }
});

// COMPROBAR SI YA HAY UNA SESIÓN ACTIVA

let detenerEscuchaProgreso = null;
auth.onAuthStateChanged((usuario) => {
    if (usuario) {
        document.getElementById("acceso").hidden = true;
        bienvenida.hidden = true;
        calendario.hidden = false;
        cerrarSesion.hidden = false;

        document.getElementById("estadoSesion").textContent =
            "¡Bienvenido/a, " + usuario.displayName + "! ❤️";
        // SINCRONIZAR EL PROGRESO EN TIEMPO REAL

if (detenerEscuchaProgreso) {
    detenerEscuchaProgreso();
}

detenerEscuchaProgreso = db.collection("PROGRESO")
    .doc("GERSON")
    .onSnapshot((documento) => {
        if (documento.exists) {
            const dias = documento.data().DIAS_ABIERTOS || [];

            localStorage.setItem(
                "diasAbiertos",
                JSON.stringify(dias)
            );

            actualizarAvance();
        }
    }, (error) => {
        console.error("Error al sincronizar el progreso:", error);
    });
    }
});
const panelInteracciones = document.getElementById("panelInteracciones");
const reaccionesSorpresa = document.getElementById("reaccionesSorpresa");
const formularioComentario = document.getElementById("formularioComentario");
const textoComentario = document.getElementById("textoComentario");
const enviarComentario = document.getElementById("enviarComentario");
const listaComentarios = document.getElementById("listaComentarios");
function cargarInteracciones(numero) {

    if (!db) return;

    const diaRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero);

    diaRef.get().then((doc) => {

        if (doc.exists) {
            console.log("Interacciones del día", numero, doc.data());
        } else {
            console.log("Este día todavía no tiene interacciones.");
        }

    }).catch((error) => {
        console.error("Error al cargar interacciones:", error);
    });

}
function mostrarBotonesReaccion(numero) {

    const reacciones = ["❤️", "🥰", "😍", "😂", "🥹"];

    const usuario = auth.currentUser;

    reaccionesSorpresa.innerHTML = "";

    const reaccionRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero)
        .collection("REACCIONES");

    reaccionRef.get().then((consulta) => {

        let reaccionSeleccionada = "";

        if (usuario) {
            const miReaccion = consulta.docs.find(
                doc => doc.id === usuario.uid
            );

            if (miReaccion) {
                reaccionSeleccionada = miReaccion.data().REACCION;
            }
        }

        reacciones.forEach((emoji) => {

            const boton = document.createElement("button");

            boton.textContent = emoji;
            boton.className = "boton-reaccion";
            boton.type = "button";

            if (emoji === reaccionSeleccionada) {
                boton.classList.add("seleccionada");
            }

            boton.addEventListener("click", () => {
                guardarReaccion(numero, emoji)
    .then(() => mostrarBotonesReaccion(numero))
    .catch(error => console.error(error));
            });

            reaccionesSorpresa.appendChild(boton);

        });

    }).catch((error) => {
        console.error("Error al cargar reacciones:", error);
    });
}
function guardarReaccion(numero, emoji) {

    const usuario = auth.currentUser;

    if (!db || !usuario) {
        alert("Inicia sesión para reaccionar ❤️");
        return Promise.reject("Usuario no autenticado");
    }

    const reaccionRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero)
        .collection("REACCIONES")
        .doc(usuario.uid);

    return reaccionRef.set({
        USUARIO: usuario.email,
        REACCION: emoji,
        FECHA: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
}
function guardarComentario(numero, comentario) {

    if (!db || !comentario.trim()) return;

    const diaRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero);

    diaRef.collection("COMENTARIOS").add({
        TEXTO: comentario.trim(),
        FECHA: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        textoComentario.value = "";
        console.log("Comentario guardado");
    })
    .catch((error) => {
        console.error("Error al guardar comentario:", error);
    });
}

enviarComentario.addEventListener("click", () => {
    guardarComentario(
        window.diaSorpresaActual,
        textoComentario.value
    );
});
function mostrarComentarios(numero) {

    if (!db) return;

    listaComentarios.innerHTML = "<p>Cargando comentarios...</p>";

    const comentariosRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero)
        .collection("COMENTARIOS");

    comentariosRef.get()
        .then((consulta) => {

            listaComentarios.innerHTML = "";

            if (consulta.empty) {
                listaComentarios.textContent = "Todavía no hay comentarios ❤️";
                return;
            }

            consulta.forEach((doc) => {

                const datos = doc.data();
                const comentario = document.createElement("div");

                comentario.className = "comentario-dia";
                comentario.textContent = datos.TEXTO;
                
                mostrarReaccionesComentario(numero, doc.id, comentario);
                
                listaComentarios.appendChild(comentario);

            });

        })
        .catch((error) => {
            console.error("Error al mostrar comentarios:", error);
        });
}
function mostrarReaccionesComentario(numero, comentarioId, contenedor) {

    const reacciones = ["❤️", "🥰", "😍", "😂", "🥹"];
    const usuario = auth.currentUser;

    if (!db || !usuario) return;

    const reaccionesRef = db
        .collection("PROGRESO")
        .doc("GERSON")
        .collection("INTERACCIONES")
        .doc("DIA_" + numero)
        .collection("COMENTARIOS")
        .doc(comentarioId)
        .collection("REACCIONES");

    reaccionesRef.get().then((consulta) => {

        let miReaccion = "";

        const encontrada = consulta.docs.find(
            doc => doc.id === usuario.uid
        );

        if (encontrada) {
            miReaccion = encontrada.data().REACCION;
        }

        reacciones.forEach((emoji) => {

            const boton = document.createElement("button");

            boton.textContent = emoji;
            boton.className = "boton-reaccion";
            boton.type = "button";

            if (emoji === miReaccion) {
                boton.classList.add("seleccionada");
            }

            boton.addEventListener("click", () => {

                reaccionesRef.doc(usuario.uid).set({
                    USUARIO: usuario.email,
                    REACCION: emoji,
                    FECHA: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true })
                .then(() => {
                    contenedor.querySelectorAll("button").forEach(b => b.remove());
                    mostrarReaccionesComentario(numero, comentarioId, contenedor);
                })
                .catch(error => console.error(error));

            });

            contenedor.appendChild(boton);

        });

    }).catch(error => {
        console.error("Error al cargar reacciones del comentario:", error);
    });
}
