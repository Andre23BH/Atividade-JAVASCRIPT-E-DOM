const statusTexto = document.getElementById("statusTexto");
const indicador = document.querySelector("#indicador");
const ligar = document.getElementById("ligar");
const desligar = document.getElementById("desligar");
const alternar = document.getElementById("alternar");

let ligado = false;

function atualizarMaquina() {
    if (ligado === true) {
        statusTexto.textContent = "MÁQUINA LIGADA";
        indicador.style.backgroundColor = "green";

    } else {
        statusTexto.textContent = "MÁQUINA DESLIGADA";
        indicador.style.backgroundColor = "red";
      
    }
}

function botaoLigar() {
    ligado = true;
    atualizarMaquina();
}

function botaoDesligar() {
    ligado = false;
    atualizarMaquina();
}

function botaoAlternar() {
    ligado = !ligado;
    atualizarMaquina();
}

ligar.addEventListener("click", botaoLigar);
desligar.addEventListener("click", botaoDesligar);
alternar.addEventListener("click", botaoAlternar);
