let botao = document.getElementById("btn_cadastrar");
let nome = document.getElementById("nome");
let idade = document.getElementById("idade");
let cidade = document.getElementById("cidade");
let profissao = document.getElementById("profissao");
let resultado = document.getElementById("resultado");



botao.addEventListener("click",function(){
   let nom = nome.value;
   let idad = Number(idade.value);
   let cidad = cidade.value;
   let prof = profissao.value;
   resultado.textContent = "Nome: "+typeof nom+" | idade: "+typeof idad+" | Cidade: "+ typeof cidad+" | Profissão: "+typeof prof;
});

