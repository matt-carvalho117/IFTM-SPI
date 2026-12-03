import audio from "./audio.js";
import trocarTela from "./telasControl.js";
import dados from "./textos.js";

const dias = dados.dias;

let progressoJogador;
let indexDia;
let indexCena;
let finais;
let escolhaFinal = "";
let trofeus;

let campoFalas = document.getElementById("falas");
let campoNome = document.getElementById("nome");
let op1 = document.getElementById("opcao1");
let op2 = document.getElementById("opcao2");
let btnContinuar = document.getElementById("continuar");
let img1 = document.getElementById("img1");
let img2 = document.getElementById("img2");
let background = document.getElementById("game");

let indexCreditos = 0;
let campoCreditos = document.getElementById("campoCreditos");
let creditosAtivos = false;
let creditosAtual = [];

op1.addEventListener("click", function () {
    const cenaAtual = dias[indexDia].cenas[indexCena];
    escolher(cenaAtual, 1);
});

op2.addEventListener("click", function () {
    const cenaAtual = dias[indexDia].cenas[indexCena];
    escolher(cenaAtual, 2);
});

btnContinuar.addEventListener("click", function () {

    if (creditosAtivos) {
        textoCreditos();
        return;
    }

    indexCena++;
    renderizar();
});


function salvarProgresso() {
    let idUsuario = localStorage.getItem("Usuario-Logado");

    let progressos = JSON.parse(localStorage.getItem("Progresso"));

    progressoJogador.dia = indexDia;
    progressoJogador.finais = finais;
    progressoJogador.trofeus = trofeus;

    progressos[idUsuario] = progressoJogador;

    localStorage.setItem("Progresso", JSON.stringify(progressos));
}


function carregarProgresso() {
    let idUsuario = localStorage.getItem("Usuario-Logado");

    let progressos = JSON.parse(localStorage.getItem("Progresso"));

    return progressos[idUsuario];
}


function renderizar() {

    if (indexDia >= dias.length) {
        final();
        return;
    }

    const diaAtual = dias[indexDia];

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
            renderizarFalas(diaAtual, cenaAtual);
            break;

        case "opcao":
            renderizarOpcoes(diaAtual, cenaAtual);
            break;

        case "narrador":
            renderizarNarrador(diaAtual, cenaAtual);
            break;
    }
}


function renderizarFalas(dia, cena) {
    img1.hidden = false;
    img2.hidden = false;

    img1.src = "./assets/images/" + cena.img1;
    img2.src = "./assets/images/" + cena.img2;

    background.style.backgroundImage =
        `url("./assets/images/${cena.background || dia.backgroundPadrao}")`;

    campoNome.textContent = cena.personagem;
    campoFalas.textContent = cena.fala;

    op1.hidden = true;
    op2.hidden = true;

    btnContinuar.hidden = false;
}


function renderizarOpcoes(dia, cena) {
    campoNome.textContent = cena.personagem;

    background.style.backgroundImage =
        `url("./assets/images/${cena.background || dia.backgroundPadrao}")`;

    op1.hidden = false;
    op2.hidden = false;

    btnContinuar.hidden = true;

    campoFalas.textContent = cena.pergunta;

    op1.textContent = cena.opcoes[0].texto;
    op2.textContent = cena.opcoes[1].texto;
}


function renderizarNarrador(dia, cena) {
    img1.hidden = true;
    img2.hidden = true;

    background.style.backgroundImage =
        `url("./assets/images/${cena.background || dia.backgroundPadrao}")`;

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
    trofeus = progressoJogador.trofeus;

    creditosAtivos = false;
    indexCreditos = 0;

    renderizar();
}



function escolher(cena, opcao) {

    switch (opcao) {

        case 1:
            trofeus.push(cena.opcoes[0].trofeu);

            img1.hidden = true;
            img2.hidden = true;

            campoNome.textContent = "Narrador";

            background.style.backgroundImage =
                `url("./assets/images/${cena.opcoes[0].background}")`;

            campoFalas.textContent = cena.opcoes[0].resposta;

            escolhaFinal = cena.opcoes[0].final;

            op1.hidden = true;
            op2.hidden = true;

            btnContinuar.hidden = false;
            break;

        case 2:
            trofeus.push(cena.opcoes[1].trofeu);

            img1.hidden = true;
            img2.hidden = true;

            campoNome.textContent = "Narrador";

            background.style.backgroundImage =
                `url("./assets/images/${cena.opcoes[1].background}")`;

            campoFalas.textContent = cena.opcoes[1].resposta;

            escolhaFinal = cena.opcoes[1].final;

            op1.hidden = true;
            op2.hidden = true;

            btnContinuar.hidden = false;
            break;
    }
}


function final() {

    switch (escolhaFinal) {

        case "finalRenegade":
            salvarProgresso();
            iniciarCreditos(dados.finalRenegade, audio.renegade);
            break;

        case "finalCruelSummer":
            salvarProgresso();
            iniciarCreditos(dados.finalCruelSummer, audio.cruelSummer);
            break;
    }
}
let timerCreditos;

function iniciarCreditos(final, musica) {
    trocarTela("game", "creditos");
    musica.play();
    creditosAtivos = true;
    creditosAtual = final;
    indexCreditos = 0;

    timerCreditos = setInterval(textoCreditos, 5000);
}


function textoCreditos() {

    if (indexCreditos >= creditosAtual.length) {
        clearInterval(timerCreditos);
        window.location.reload();
        return;
    }

    campoCreditos.textContent = creditosAtual[indexCreditos];

    campoCreditos.classList.remove("animacao-fade");
    void campoCreditos.offsetWidth;
    campoCreditos.classList.add("animacao-fade");

    indexCreditos++;
}

export { iniciar, carregarProgresso };