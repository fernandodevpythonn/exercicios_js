let nome = document.getElementById("nome");
let idade = document.getElementById("idade");
let curso = document.getElementById("curso");




document.addEventListener("DOMContentLoaded",function(){
btn = document.getElementById("btn_cadastrar");
btn.addEventListener("click",function(){
let nom = nome.value;
let idad = idade.value;
let cur = curso.value;

let estudantes = {
nome : nom,
idade:idad,
curso:cur
};
    const resultado = document.getElementById("resultado");
    resultado.textContent = "estudante "+estudantes.nome+" com "+estudantes.idade+" anos, cadastrado no curso "+estudantes.curso;
    });
});