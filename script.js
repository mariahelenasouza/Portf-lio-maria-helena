
// FUNCIONALIDADE 1: Saudação por horário

let hora = new Date().getHours();

let mensagem = "";

if (hora < 12) {
    mensagem = "Bom dia! Seja bem-vindo!";
} else if (hora < 18) {
    mensagem = "Boa tarde! Seja bem-vindo!";
} else {
    mensagem = "Boa noite! Seja bem-vindo!";
}

document.getElementById("saudacao").textContent = mensagem;


// FUNCIONALIDADE 2: Modo claro e escuro

function mudarTema() {
    document.body.classList.toggle("escuro");
}



