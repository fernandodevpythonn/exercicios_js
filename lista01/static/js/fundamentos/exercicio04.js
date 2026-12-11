
const botao = document.getElementById("btn_cadastrar");
const resultado = document.getElementById("resultado");
let produto = document.getElementById("produto");
let valor = document.getElementById("valor");
let quantidade = document.getElementById("quantidade");


botao.addEventListener("click", function(){
  let pdt = produto.value;
  let qtd = Number(quantidade.value);
  let vlr = Number(valor.value);
  let total = qtd * vlr;
  resultado.textContent = "o valor de total de "+ pdt +" é " + total;
});
console.log(produto.value);
console.log(valor.value);
console.log(quantidade.value);