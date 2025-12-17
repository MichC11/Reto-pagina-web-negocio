const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const form = document.getElementById("form");
const parrafo = document.getElementById("warnings");
const parrafotrue = document.getElementById("warningtrue");

form.addEventListener("submit", e=>{
    e.preventDefault();
    let warningtrue = ""
    let warnings = ""
    let entrar = false;
    let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,4})+$/
    parrafo.innerHTML = ""
    parrafotrue.innerHTML = ""
    if(nombre.value.length < 6){
    warnings += `El nombre no es válido <br>`
    entrar = true;
    }
    if(!regexEmail.test(email.value)){
    warnings += `El email no es válido <br>`
    entrar = true;    
    }
    if(entrar){
        parrafo.innerHTML = warnings;
    } else {
    warningtrue += `Enviado <br>`
    parrafotrue.innerHTML = warningtrue;
    }
})