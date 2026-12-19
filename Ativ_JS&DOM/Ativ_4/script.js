let mensagem = document.querySelector("#mensagem");
let alterar = document.querySelector("#alterar");

let evento = false;

function alterarInfo() {
    if (evento === false) {
        /* "none" - Esconder o elemento (ele some da tela e não ocupa espaço) */
        mensagem.style.display = "none";

        alterar.textContent = "Mostrar";
        evento = true;
    } else {
        /* "block" - Mostrar o elemento novamente. */
        mensagem.style.display = "block";
        
        alterar.textContent = "Esconder";
        evento = false;
    }
}

alterar.addEventListener("click", alterarInfo);