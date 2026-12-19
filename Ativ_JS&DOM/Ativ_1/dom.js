/*Criando variaveis que recebe o valor do ID pelo metódo*/
let titulo = document.getElementById("titulo");
let botao = document.getElementById("botao");

let evento = true;

/*O método permiti ler ou escrever o texto de um elemento HTML.
Se você atribui um novo valor a elemento.textContent = "Novo texto", o navegador atualiza o que aparece na tela na hora — sem recarregar a página. */
function alterarTitulo() {
    titulo.textContent = "Estou aprendendo DOM!";
}

/*elemento.addEventListener(evento ,função)*/
botao.addEventListener("click", alterarTitulo);