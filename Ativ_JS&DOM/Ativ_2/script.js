/* Para selecionar um elemento pelo ID usando querySelector(), precisamos utilizar #. */
let botao_Vermelho = document.querySelector("#vermelho");
let botao_verde = document.querySelector("#verde");

/* Armazenar o estado atual do botão. */
let vermelhoInvertido = false;
let verdeInvertido = false;

/* Para passar um valor textual que representa uma cor CSS, deve utilizar o texto dentro das aspas. */
function alterarVermelho() {
    if (vermelhoInvertido === false) {
        botao_Vermelho.style.backgroundColor = "white";
        botao_Vermelho.style.color = "red"; 
        vermelhoInvertido = true;
    } else {
        botao_Vermelho.style.backgroundColor = "red";
        botao_Vermelho.style.color = "white";
        vermelhoInvertido = false;
    }
}

function alterarVerde() {
    if (verdeInvertido === false) {
        botao_verde.style.backgroundColor = "white";
        botao_verde.style.color = "green";
        verdeInvertido = true;
    } else {
        botao_verde.style.backgroundColor = "green";
        botao_verde.style.color = "white";
        verdeInvertido = false;
    }
}

botao_Vermelho.addEventListener("click", alterarVermelho);
botao_verde.addEventListener("click", alterarVerde);