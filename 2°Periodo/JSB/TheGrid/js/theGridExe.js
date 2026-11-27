import dias from "./textos.js";

let progressoJogador;
let indexDia;
let indexCena;
let finais;
let infos;
let trofeus;
let campoFalas = document.getElementById("falas");
let campoNome = document.getElementById("nome");
let op1 = document.getElementById("opcao1");
let op2 = document.getElementById("opcao2");
let btnContinuar = document.getElementById("continuar");
let img1 = document.getElementById("img1");
let img2 = document.getElementById("img2");
let background = document.getElementById("game");

op1.addEventListener("click", function () {
    const cenaAtual = dias[indexDia].cenas[indexCena];
    escolher(cenaAtual, 1);
});

op2.addEventListener("click", function () {
    const cenaAtual = dias[indexDia].cenas[indexCena];
    escolher(cenaAtual, 2);
});

btnContinuar.addEventListener("click", function () {
    indexCena++;
    renderizar();
});

function salvarProgresso() {
    let idUsuario = localStorage.getItem("Usuario-Logado");

    let progressos = JSON.parse(localStorage.getItem("Progresso"));

    progressoJogador.dia = indexDia;

    progressos[idUsuario] = progressoJogador;

    localStorage.setItem("Progresso", JSON.stringify(progressos));
}

function carregarProgresso() {
    let idUsuario = localStorage.getItem("Usuario-Logado");

    let progressos = JSON.parse(localStorage.getItem("Progresso"));

    return progressos[idUsuario];
}

function renderizar() {
    const diaAtual = dias[indexDia];

    if (indexDia >= dias.length) {
        campoFalas.textContent = "fim";
        return;
    }

    if (indexCena >= diaAtual.cenas.length) {
        indexDia++;
        indexCena = 0;
        salvarProgresso();
        renderizar();
        return;
    }

    const cenaAtual = diaAtual.cenas[indexCena];

    switch (cenaAtual.tipo) {
        case "fala":
            renderizarFalas(cenaAtual);
            break;

        case "opcao":
            renderizarOpcoes(cenaAtual);
            break;
        case "narrador":
            renderizarNarrador(cenaAtual);
            break;
    }

}

function renderizarFalas(cena) {
    img1.hidden = false;
    img2.hidden = false;
    img1.src = "./assets/images/" + cena.img1;
    img2.src = "./assets/images/" + cena.img2;
    background.style.backgroundImage = `url("./assets/images/${cena.background}")`;
    campoNome.textContent = cena.personagem;
    campoFalas.textContent = cena.fala;
    op1.hidden = true;
    op2.hidden = true;
    btnContinuar.hidden = false;
}

function renderizarOpcoes(cena) {
    campoNome.textContent = cena.personagem;
    op1.hidden = false;
    op2.hidden = false;
    btnContinuar.hidden = true;
    campoFalas.textContent = cena.pergunta;
    op1.textContent = cena.opcoes[0].texto;
    op2.textContent = cena.opcoes[1].texto;
}

function renderizarNarrador(cena) {
    img1.hidden = true;
    img2.hidden = true;
    campoNome.textContent = cena.personagem;
    campoFalas.textContent = cena.fala;
    op1.hidden = true;
    op2.hidden = true;
    btnContinuar.hidden = false;
}


function iniciar() {
    progressoJogador = carregarProgresso();
    indexDia = progressoJogador.dia;
    indexCena = 0;
    finais = progressoJogador.finais;
    infos = progressoJogador.infos;
    trofeus = progressoJogador.trofeus;
    renderizar();
}

function escolher(cena, opcao) {
    switch (opcao) {
        case 1:
            trofeus.push(cena.opcoes[0].trofeu);
            img1.hidden = true;
            img2.hidden = true;
            campoNome.textContent = "Narrador";
             background.style.backgroundImage = `url("./assets/images/${cena.opcoes[0].background}")`;
            campoFalas.textContent = cena.opcoes[0].resposta;
            op1.hidden = true;
            op2.hidden = true;
            btnContinuar.hidden = false;
            break;
        case 2:
            trofeus.push(cena.opcoes[1].trofeu);
            img1.hidden = true;
            img2.hidden = true;
            campoNome.textContent = "Narrador"
            campoFalas.textContent = cena.opcoes[1].resposta;
            op1.hidden = true;
            op2.hidden = true;
            btnContinuar.hidden = false;
            break;
    }
}

export default iniciar;