// main.js → Inicializa todo

window.addEventListener("DOMContentLoaded",()=>{
const piramide=document.getElementById("piramide");
generatePyramid(piramide,6); // hasta 32 jugadores aprox (1+2+3+4+5+6+...)
initBackground();
connectCards();
window.addEventListener("resize",connectCards); // recalcula al redimensionar
});
