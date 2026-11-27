function trocarTela(atual, proxima){
    document.getElementById(atual).hidden = true;
    document.getElementById(proxima).hidden = false;
}

export default trocarTela;