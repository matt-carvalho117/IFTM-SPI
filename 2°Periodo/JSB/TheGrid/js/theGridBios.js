import init from "./init.js";
import trocarTela from "./telasControl.js";

let terminalCampo = document.getElementById("displayTerminal");
let terminal = document.getElementById("terminal");
let i = 0;
let flagFinalizarTestes;

function iniciarBios(){
     flagFinalizarTestes = setInterval(testes, 50);
}

function testes(){
    if(i < init.length){
        let testesRealizados = document.createElement("p");
        testesRealizados.textContent = init[i];
        terminalCampo.append(testesRealizados);
        terminal.scrollTop = terminal.scrollHeight;
        i++;
    }else{
        clearInterval(flagFinalizarTestes);
      
        let loginScript = document.createElement("script");
        let menuScript = document.createElement("script");
        let theGridExe = document.createElement("script");
       

        loginScript.src = "js/login.js";
        loginScript.defer = true;
        loginScript.type = "module";

        menuScript.src = "js/menu.js";
        menuScript.defer = true;
        menuScript.type = "module";

        theGridExe.src = "js/theGridExe.js";
        theGridExe.defer = true;
        theGridExe.type = "module";

      
        document.head.append(loginScript);
        document.head.append(menuScript);
        document.head.append(theGridExe);
        setTimeout(function(){trocarTela("terminal","login")}, 2000); 
    }
}

iniciarBios();