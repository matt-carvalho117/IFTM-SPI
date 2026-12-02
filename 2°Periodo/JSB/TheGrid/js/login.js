import trocarTela from "./telasControl.js";
import intro from "./intro.js";
import audio from "./audio.js";
import menu from "./menu.js";

document.getElementById("logar").addEventListener("click", loginUsuario);
let btnSim = document.getElementById("btnSim");
btnSim.addEventListener("click", cadastroNovoUsuario);
let btnNao = document.getElementById("btnNao");
btnNao.addEventListener("click", recusarCadastro);
let mensagemInfo = document.getElementById("mensagemInfo");
let campoIntro = document.getElementById("textoIntro");
let indexIntro = 0;
let nomeTemp = "";
let senhaTemp = "";

function loginUsuario() {
    let nome = document.getElementById("usuario").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let vetUsuariosSalvos = JSON.parse(localStorage.getItem("Usuarios"));

    btnSim.hidden = true;
    btnNao.hidden = true;
    mensagemInfo.textContent = "";

    if (nome === "" || senha === "") {
        mensagemInfo.textContent = "Os campos não podem estar vazios, tente novamente!";
        return;
    }

    if (!vetUsuariosSalvos) {
        let usuarios = [];
        let usuario = {
            id: Math.floor(Math.random() * 100),
            nome: nome,
            senha: senha
        }
        usuarios.push(usuario);

        localStorage.setItem("Usuarios", JSON.stringify(usuarios));
        localStorage.setItem("Usuario-Logado", usuario.id);

        let progresso = JSON.parse(localStorage.getItem("Progresso")) || {};

        progresso[usuario.id] = {
            dia: 0, 
            nome: usuario.nome,
            primeiraVez: true,
            finais: [],
            infos: [],
            trofeus: []
        }
        localStorage.setItem("Progresso", JSON.stringify(progresso));
        animacaoIntro();

    }
    else {
        let usuarioEncontrado = vetUsuariosSalvos.find(usuario =>
            nome === usuario.nome && senha === usuario.senha
        );

        if (usuarioEncontrado) {
            localStorage.setItem("Usuario-Logado", usuarioEncontrado.id);
            audio.menu.play();
            trocarTela("login", "menu");
            menu();
        } else {
            mensagemInfo.textContent = "Usuario não encontrado, deseja cadastrar um novo usuario?"
            nomeTemp = nome;
            senhaTemp = senha
            btnSim.hidden = false;
            btnNao.hidden = false;
        }
    }
}

function cadastroNovoUsuario() {
    let vetUsuariosSalvos = JSON.parse(localStorage.getItem("Usuarios"));

    let usuario = {
        id: Math.floor(Math.random() * 100),
        nome: nomeTemp,
        senha: senhaTemp
    }
    vetUsuariosSalvos.push(usuario);

    localStorage.setItem("Usuarios", JSON.stringify(vetUsuariosSalvos));
    localStorage.setItem("Usuario-Logado", usuario.id);

    let progressoSalvo = JSON.parse(localStorage.getItem("Progresso")) || {};

    progressoSalvo[usuario.id] = {
        dia: 0,
        nome: usuario.nome,
        primeiraVez: true,
        finais: [],
        infos: [],
        trofeus: []
    }

    localStorage.setItem("Progresso", JSON.stringify(progressoSalvo));
    animacaoIntro();
}

function recusarCadastro() {
    mensagemInfo.textContent = "Tente novamente com outro usuário e senha;";
    btnSim.hidden = true;
    btnNao.hidden = true;
}

let flagFinalizarIntro;
let timer9500;
let timer47000;
document.getElementById("pularIntro").addEventListener("click", pularIntro);

function animacaoIntro() {
    trocarTela("login", "intro");

    indexIntro = 0;
    campoIntro.textContent = "";

    const idMusica = audio.musicaIntro.play();

    audio.musicaIntro.once("play", function () {

        timer9500 = setTimeout(function () {
            textoIntro();
            flagFinalizarIntro = setInterval(textoIntro, 4200);
        }, 9500);

        timer47000 = setTimeout(function () {
            clearInterval(flagFinalizarIntro);

            campoIntro.classList.remove("animacao-fade", "textoIntro");

            void campoIntro.offsetWidth;

            campoIntro.textContent = "The Grid";
            campoIntro.classList.add("text-flicker-in-glow", "logo");

        }, 47000);

    }, idMusica);

    audio.musicaIntro.once("end", function () {
        clearInterval(flagFinalizarIntro);
        clearTimeout(timer9500);
        clearTimeout(timer47000);
        audio.menu.play();
        menu();
        trocarTela("intro", "menu");

    }, idMusica);
}

function textoIntro() {
    if (indexIntro >= intro.length) {
        clearInterval(flagFinalizarIntro);
        return;
    }

    campoIntro.textContent = intro[indexIntro];

    campoIntro.classList.remove("animacao-fade");
    void campoIntro.offsetWidth;
    campoIntro.classList.add("animacao-fade");

    indexIntro++;
}

function pularIntro() {
    clearInterval(flagFinalizarIntro);
    clearTimeout(timer9500);
    clearTimeout(timer47000);

    audio.musicaIntro.stop();
    menu();
    trocarTela("intro", "menu");
}