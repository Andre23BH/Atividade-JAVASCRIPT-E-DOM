const verde = document.querySelector("#verde");
const amarelo = document.querySelector("#amarelo");
const vermelho = document.querySelector("#vermelho");
const botao_verde = document.getElementById("botao_verde");
const botao_amarelo = document.getElementById("botao_amarelo");
const botao_vermelho = document.getElementById("botao_vermelho");
const resetar = document.getElementById("resetar");

let semaforoVerde = false;
let semaforoAmarelo = false;
let semaforoVermelho = false;

function resetarSemaforo() {
    semaforoVerde = false;
    verde.style.backgroundColor = "gray";

    semaforoAmarelo = false;
    amarelo.style.backgroundColor = "gray";

    semaforoVermelho = false;
    vermelho.style.backgroundColor = "gray";
}


function corVerde() {
    if (semaforoVerde === false) {
        resetarSemaforo();
        verde.style.backgroundColor  = "green";
        semaforoVerde = true;
    } else {
        verde.style.backgroundColor = "gray";
        semaforoVerde = false
    }
}

function corAmarelo() {
    if (semaforoAmarelo === false) {
        resetarSemaforo();
        amarelo.style.backgroundColor = "yellow";
        semaforoAmarelo = true;
    } else {
        amarelo.style.backgroundColor = "gray";
        semaforoAmarelo = false
    }
}

function corVermelho() {
    if (semaforoVermelho === false) {
        resetarSemaforo();
        vermelho.style.backgroundColor = "red";
        semaforoVermelho = true;
    } else {
        vermelho.style.backgroundColor = "gray";
        semaforoVermelho = false;
    }
}

botao_verde.addEventListener("click", corVerde);
botao_amarelo.addEventListener("click", corAmarelo);
botao_vermelho.addEventListener("click", corVermelho);
resetar.addEventListener("click", resetarSemaforo);