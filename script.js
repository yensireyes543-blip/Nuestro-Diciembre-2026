const botonAbrir = document.getElementById("abrirCalendario");
const bienvenida = document.getElementById("bienvenida");
const calendario = document.getElementById("calendario");
const contenedorDias = document.getElementById("dias");

// Abrir el calendario después de la bienvenida
botonAbrir.addEventListener("click", () => {
    bienvenida.hidden = true;
    calendario.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Obtener la fecha de Honduras
function obtenerFechaHonduras() {
    const fecha = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Tegucigalpa",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());

    return fecha;
}

// Crear las 24 ventanitas
function crearCalendario() {
    const fechaActual = obtenerFechaHonduras();
    const [anio, mes, dia] = fechaActual.split("-").map(Number);

    contenedorDias.innerHTML = "";

    for (let numero = 1; numero <= 24; numero++) {
        const boton = document.createElement("button");
        boton.classList.add("dia");

        const fechaApertura = new Date(2026, 11, numero);
        const hoy = new Date(anio, mes - 1, dia);

        const desbloqueado =
            hoy >= fechaApertura;

        boton.textContent = desbloqueado
            ? numero
            : "🔒 " + numero;

        if (!desbloqueado) {
            boton.classList.add("bloqueado");
            boton.disabled = true;
            boton.title = "Este día todavía no está disponible";
        } else {
            boton.addEventListener("click", () => {
                alert("¡Día " + numero + "! ❤️ Pronto agregaremos aquí tu sorpresa.");
            });
        }

        contenedorDias.appendChild(boton);
    }
}

crearCalendario();
