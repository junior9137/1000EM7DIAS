/*const sal = "sal";
const arroz = "arroz";
const precoSal = 5.00;
const precoArroz = 2;

function soma() {
    const soma = precoSal + precoArroz;
    console.log(soma);
}

console.log(sal, precoSal);
console.log(arroz, precoArroz);
soma();*/

/* 
objetivo quando clicar no botao mostrar o formulario
1 - qual bota clicar?
2 - qual formulario mostrar?
3 - qual mascara?
4 - o que é mostrar?
    trazer o formulario da esquerda para a direita
    centralizar o formulariona tela
    exibir a mascara
*/
const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario");

function mostrarForm() {
  formulario.style.left = "50%";
  formulario.style.transform = "translateX(-50%)";
  mascara.style.visibility = "visible";
}

function esconderForm() {
  formulario.style.left = "-340px";
  formulario.style.transform = "translateX(-50%)";
  mascara.style.visibility = "hidden";
}
