import trocarTela from "./telasControl.js";
import iniciar from "./theGridExe.js";
import audio from "./audio.js";

document.getElementById("btnIniciar").addEventListener("click", function(){ audio.menu.stop();trocarTela("menu", "game"); iniciar();});

let campoBoasVindas = document.getElementById("msgBoasVindas");

campoBoasVindas.textContent = "Olá, seja bem-vindo(a) " + localStorage.getItem("Usuario-Logado-Nome") + "!";