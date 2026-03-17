let notas = [];

function adicionarNota() {
  let inputElement = document.getElementById("nota");
  let valor = parseFloat(inputElement.value);

  if (isNaN(valor) || valor < 0 || valor > 10) {
    alert("Por favor, insira uma nota válida entre 0 e 10.");
    return; 
  }

  if (notas.length >= 5) {
    alert("Você já adicionou o limite máximo de 5 notas.");
    return;
  }

  notas.push(valor);

  atualizarLista();
  inputElement.value = ""; 
  inputElement.focus(); 
}

function atualizarLista() {
  let listaElement = document.getElementById("listaNotas");
  listaElement.innerHTML = ""; 

  for (let i = 0; i < notas.length; i++) {
    listaElement.innerHTML += `<li>Nota ${i + 1}: ${notas[i].toFixed(1)}</li>`;
  }
}
function calcularMedia() {
 
  if (notas.length === 0) {
    alert("Adicione pelo menos duas nota para calcular a média.");
    return;
  }
  let soma = 0;

  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }

  let media = soma / notas.length;
  document.getElementById("resultadoMedia").innerHTML = `A média final é: <strong>${media.toFixed(2)}</strong>`;
}