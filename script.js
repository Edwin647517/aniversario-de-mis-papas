
const portada = document.getElementById("portada");
const galeria = document.getElementById("galeria");
const abrirRegalo = document.getElementById("abrirRegalo");
const volverInicio = document.getElementById("volverInicio");

const fotoActual = document.getElementById("fotoActual");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const contador = document.getElementById("contador");
const dedicatoria = document.getElementById("dedicatoria");
const puntos = document.getElementById("puntos");
const musica = document.getElementById("musicaFondo");

let indice = 1;

const dedicatorias = [
    "18 años caminando juntos bajo la bendición de Dios. ❤️",
    "Dios unió sus caminos y les regaló una hermosa historia.",
    "El amor verdadero se demuestra cada día.",
    "Juntos han superado pruebas y recibido bendiciones.",
    "Que nunca falte Dios en el centro de su hogar. 🙏",
    "Cada año juntos es un regalo del cielo.",
    "Una historia llena de fe, amor y esperanza.",
    "De la mano de Dios, siempre hacia adelante.",
    "El matrimonio es una bendición que se cultiva cada día.",
    "Gracias a Dios por cada momento compartido.",
    "Su amor es un testimonio de perseverancia.",
    "18 años de recuerdos que vivirán para siempre.",
    "Que Dios siga guiando sus corazones.",
    "Las mejores historias se construyen juntos.",
    "El amor, la fe y la paciencia los han acompañado.",
    "Cada sonrisa guarda un recuerdo especial.",
    "Dios ha sido fiel en cada temporada.",
    "Un hogar construido con amor y bendiciones.",
    "Que nunca se apague la alegría de estar juntos.",
    "El tiempo pasa, pero los recuerdos permanecen.",
    "Una vida compartida y miles de razones para agradecer.",
    "Que Dios les conceda muchos años más juntos.",
    "Su unión es una hermosa bendición.",
    "El amor crece cuando Dios es su fundamento.",
    "Gracias por enseñarnos el valor de la familia.",
    "Que la fe siga fortaleciendo su matrimonio.",
    "18 años de compañerismo, paciencia y amor.",
    "Dios siga escribiendo capítulos hermosos en su historia.",
    "Que cada nuevo amanecer traiga más bendiciones.",
    "Su historia es un regalo para quienes los rodeamos.",
    "Juntos, con Dios siempre por delante.",
    "El amor nunca deja de ser. ❤️",
    "Que sus corazones sigan unidos en fe.",
    "18 años y todavía quedan muchos sueños por cumplir.",
    "¡Felices 18 años! Que Dios bendiga su amor por siempre. ❤️🙏"
];


function actualizarFoto() {
    fotoActual.src = `./img/foto${indice}.jpeg (2).jpeg`;

    contador.textContent = `${indice} / 35`;
    dedicatoria.textContent = dedicatorias[indice - 1];

    document.querySelectorAll(".punto").forEach((punto, i) => {
        punto.classList.toggle("activo", i === indice - 1);
    });
}

for (let i = 1; i <= 35; i++) {
    const punto = document.createElement("span");
    punto.classList.add("punto");

    if (i === 1) {
        punto.classList.add("activo");
    }

    puntos.appendChild(punto);
}

abrirRegalo.addEventListener("click", () => {
    portada.classList.add("oculto");
    galeria.classList.remove("oculto");

    musica.play().catch(() => {
        console.log("El navegador necesita otra interacción para reproducir música.");
    });

    actualizarFoto();
});

volverInicio.addEventListener("click", () => {
    galeria.classList.add("oculto");
    portada.classList.remove("oculto");
});


siguiente.addEventListener("click", () => {

    if (indice < 35) {
        indice++;
        actualizarFoto();
    } else {
        document.querySelector(".marco-foto").classList.add("oculto");
        contador.classList.add("oculto");
        dedicatoria.classList.add("oculto");
        puntos.classList.add("oculto");

        document.getElementById("despedida").classList.remove("oculto");
    }

});

anterior.addEventListener("click", () => {
    indice--;

    if (indice < 1) {
        indice = 35;
    }

    actualizarFoto();
});
