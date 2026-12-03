import audio from "./audio.js";
import trocarTela from "./telasControl.js";
import { iniciar, carregarProgresso } from "./theGridExe.js";


function menu() {
    let progressoJogador = carregarProgresso();
    document.getElementById("btnIniciar").addEventListener("click", function () { audio.menu.stop(); audio.select.play(); trocarTela("menu", "game"); iniciar(); });
    document.getElementById("btnIniciar").addEventListener("mouseover", function () { audio.hover.play(); });
    let campoBoasVindas = document.getElementById("msgBoasVindas");

    campoBoasVindas.textContent = "Olá, seja bem-vindo(a) " + progressoJogador.nome + "!";


    if (progressoJogador.primeiraVez == true) {
        document.getElementById("btnTrofeus").hidden = true;
        let campoTrofeus = document.getElementById("campoTrofeus");
        campoTrofeus.hidden = true;
    } else {
        let btnTrofeus = document.getElementById("btnTrofeus");

        btnTrofeus.hidden = false;
        campoTrofeus.hidden = true;
        btnTrofeus.addEventListener("click", function () {
            exibirTrofeus(progressoJogador);
        });
    }
}

function exibirTrofeus(progressoJogador) {
    let campoTrofeus = document.getElementById("campoTrofeus");
    campoTrofeus.hidden = false;
    let trofeus = document.createElement("p");
    trofeus.textContent = progressoJogador.trofeus;
    campoTrofeus.appendChild(trofeus);
}
export default menu;