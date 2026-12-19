const adicionar = document.getElementById("adicionar");
const zerar = document.getElementById("zerar");
const numero = document.getElementById("numero");

let contador = 0;

function contaClick() {
    contador = contador + 1;
    numero.textContent = contador;
}

function zeraContador() {
    contador = 0;
    numero.textContent = contador;
}

adicionar.addEventListener("click", contaClick);
zerar.addEventListener("click", zeraContador);
