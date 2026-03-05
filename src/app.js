import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  let simbolos = ["♦", "♥", "♠", "♣"]
  let azar = Math.floor(Math.random() * simbolos.length)

  console.log(simbolos[azar])

  let numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let numerosAzar = Math.floor(Math.random() * numeros.length);
  console.log(numeros[numerosAzar]);


  let simboloElegido = simbolos[azar];
  let numeroElegido = numeros[numerosAzar];

  document.getElementById("numeros").textContent = numeroElegido;
  document.getElementById("simboloArriba").textContent = simboloElegido;
  document.getElementById("simboloAbajo").textContent = simboloElegido;

  if(simboloElegido === "♥" || simboloElegido === "♦") {
  document.getElementById("simboloArriba").style.color = "red";
  document.getElementById("simboloAbajo").style.color = "red";
  }else {
  document.getElementById("simboloArriba").style.color = "black";
  document.getElementById("simboloAbajo").style.color = "black";
  }
};
