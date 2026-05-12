const body = document.getElementById("pagina");

function trocarTema() {

    if (body.classList.contains("claro")) {

        body.classList.remove("claro");
        body.classList.add("escuro");

    } else {

        body.classList.remove("escuro");
        body.classList.add("claro");
    }
}

function trocarFonte() {

    body.classList.toggle("fonte-grande");
}

const slides = document.querySelectorAll(".slide");

let index = 0;

function mostrarSlide() {

    for (let i = 0; i < slides.length; i++) {

        slides[i].classList.remove("ativo");
    }

    slides[index].classList.add("ativo");
}

function proximoSlide() {

    if (index == slides.length - 1) {

        index = 0;

    } else {

        index++;
    }

    mostrarSlide();
}

function slideAnterior() {

    if (index == 0) {

        index = slides.length - 1;

    } else {

        index--;
    }

    mostrarSlide();
}

document.querySelector(".next").onclick = proximoSlide;

document.querySelector(".prev").onclick = slideAnterior;

mostrarSlide();