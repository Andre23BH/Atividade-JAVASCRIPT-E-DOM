let nome = document.querySelector("#nome");
let mostrar = document.querySelector("#mostrar");
let limpar = document.querySelector("#limpar");
let resultado = document.querySelector("#resultado");

function mostrarNome() {
    resultado.textContent = "Aluno: " + nome.value;   
}

function limparNome() {
    nome.value = "";
    resultado.textContent = "";
}

mostrar.addEventListener("click", mostrarNome);
limpar.addEventListener("click", limparNome);

/*Anotações 
.value(acessar ou modificar o conteúdo digitado): manipula o valor de campos de entrada
textContent(Acessar ou alterar o texto apresentado): manipula o conteúdo textual de um elemento
*/