const caixa = document.querySelector("#caixa");
const azul = document.querySelector("#azul");
const verde = document.querySelector("#verde");
const vermelho = document.querySelector("#vermelho");
const restaurar = document.getElementById("restaurar");
const status = document.getElementById("status");

let mensagem;

function caixaAzul() {
    caixa.style.backgroundColor = "blue";
    azul.style.color = "blue";
    verde.style.color = "black";
    vermelho.style.color = "black"; 
    mensagem = "Cor selecionada: Azul";
    status.textContent = mensagem;

}

function caixaVerde() {
    caixa.style.backgroundColor = "green";
    verde.style.color = "green";
    azul.style.color = "black";
    vermelho.style.color = "black";
    mensagem = "Cor selecionada: Verde"
    status.textContent = mensagem;
}

function caixaVermelho() {
    caixa.style.backgroundColor = "red";
    vermelho.style.color = "red";
    azul.style.color = "black";
    verde.style.color = "black";
    mensagem = "Cor selecionada: Vermelho";
    status.textContent = mensagem;
}

function resetaCor() {
    caixa.style.backgroundColor = "gray";
    azul.style.color = "black"; 
    verde.style.color = "black";
    vermelho.style.color = "black";
     
    mensagem = "Nenhuma cor selecionada";
    status.textContent = mensagem;  
}

azul.addEventListener("click", caixaAzul);
verde.addEventListener("click", caixaVerde);
vermelho.addEventListener("click", caixaVermelho);
restaurar.addEventListener("click", resetaCor);