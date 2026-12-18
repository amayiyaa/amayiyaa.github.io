// MENÚ DE NAVEGACIÓN
const enlaces = document.querySelectorAll("nav a");
const secciones = document.querySelectorAll("main section[id]");

function actualizarMenu() {
    let actual = "";

    secciones.forEach(seccion => {
        const posicion = seccion.offsetTop;

        if (window.scrollY >= posicion - 150) {
            actual = seccion.id;
        }
    });

    enlaces.forEach(enlace => {
        enlace.classList.remove("activo");

        if (enlace.getAttribute("href") === "#" + actual) {
            enlace.classList.add("activo");
        }
    });
}

window.addEventListener("scroll", actualizarMenu);
actualizarMenu();


// ORIENTADOR DE ÁREAS DEL DERECHO
const opciones = document.querySelectorAll(".caso-opcion");
const resultado = document.getElementById("resultado-caso");

const informacion = {
    laboral: {
        titulo: "Derecho laboral",
        descripcion: "Esta área estudia las relaciones entre trabajadores y empleadores, así como los derechos y obligaciones que existen en el trabajo."
    },

    civil: {
        titulo: "Derecho civil",
        descripcion: "Esta área regula las relaciones entre las personas y comprende temas como la familia, los contratos y las obligaciones."
    },

    penal: {
        titulo: "Derecho penal",
        descripcion: "Esta área estudia los delitos, las responsabilidades penales y las consecuencias jurídicas establecidas por la ley."
    }
};

opciones.forEach(boton => {
    boton.addEventListener("click", () => {
        const area = boton.dataset.area;
        const dato = informacion[area];

        if (dato && resultado) {
            resultado.innerHTML = `
                <h3>${dato.titulo}</h3>
                <p>${dato.descripcion}</p>
            `;
        }
    });
});
