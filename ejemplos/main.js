// Frases clave
const frases = [
  "¡Grande Santos FC!",
  "Orgullo Lagunero",
  "¡Juntos por la victoria!",
  "Pasión y coraje en la cancha",
  "¡Santos siempre adelante!",
  "Son nuestros ángeles",
  "Nuestros niños, nuestro futuro",
  "Invierte en sueños, invierte en Santos",
  "Apoya a los héroes del mañana",
  "Haz historia con nosotros",
  "Tu inversión cambia vidas",
  "¡Sé parte de la familia Santos!",
  "Juntos por la niñez lagunera"
];
let fraseIdx = 0;
function cambiarFrase() {
  document.getElementById("subtitle").innerText = frases[fraseIdx];
  fraseIdx = (fraseIdx + 1) % frases.length;
}
setInterval(cambiarFrase, 2500);
cambiarFrase();

// Datos de jugadores (32 jugadores, nombres completos)
const jugadores = [
  {nombre: "Carlos Ramírez García", pos: "Delantero"},
  {nombre: "Luis Torres Martínez", pos: "Mediocampista"},
  {nombre: "Miguel López Hernández", pos: "Defensa"},
  {nombre: "Javier Gómez Castillo", pos: "Portero"},
  {nombre: "Pedro Sánchez Rivera", pos: "Defensa"},
  {nombre: "Juan Pérez Morales", pos: "Delantero"},
  {nombre: "Andrés Martínez Soto", pos: "Mediocampista"},
  {nombre: "Roberto Díaz Vargas", pos: "Defensa"},
  {nombre: "Fernando Ruiz Peña", pos: "Portero"},
  {nombre: "Sergio Castro Luna", pos: "Delantero"},
  {nombre: "Alejandro Vargas Gil", pos: "Mediocampista"},
  {nombre: "Eduardo Herrera Bravo", pos: "Defensa"},
  {nombre: "Manuel Ortiz Silva", pos: "Portero"},
  {nombre: "Ricardo Molina Fuentes", pos: "Delantero"},
  {nombre: "Diego Ríos Navarro", pos: "Mediocampista"},
  {nombre: "Hugo Salinas Cordero", pos: "Defensa"},
  {nombre: "Pablo Navarro Campos", pos: "Portero"},
  {nombre: "Iván Romero Aguirre", pos: "Delantero"},
  {nombre: "Oscar Medina Paredes", pos: "Mediocampista"},
  {nombre: "Jorge León Esteban", pos: "Defensa"},
  {nombre: "Raúl Flores Ramírez", pos: "Portero"},
  {nombre: "Mario Aguirre Torres", pos: "Delantero"},
  {nombre: "Adrián Gil Martínez", pos: "Mediocampista"},
  {nombre: "Cristian Bravo Díaz", pos: "Defensa"},
  {nombre: "Esteban Soto Ruiz", pos: "Portero"},
  {nombre: "Victor Peña Castro", pos: "Delantero"},
  {nombre: "Martín Cordero Vargas", pos: "Mediocampista"},
  {nombre: "Francisco Luna Herrera", pos: "Defensa"},
  {nombre: "Emilio Campos Ortiz", pos: "Portero"},
  {nombre: "Sebastián Silva Molina", pos: "Delantero"},
  {nombre: "Ramiro Fuentes Ríos", pos: "Mediocampista"},
  {nombre: "Tomás Paredes Salinas", pos: "Defensa"}
];

// Imágenes rotativas por jugador (3 por jugador)
const imgs = Array.from({length: 32}, (_, i) => [
  `https://i.pravatar.cc/150?img=${(i%12)+1}`,
  `https://i.pravatar.cc/150?img=${((i+4)%12)+1}`,
  `https://i.pravatar.cc/150?img=${((i+8)%12)+1}`
]);
let currentImgs = imgs.map(arr => arr[0]);
let imgIdx = Array(imgs.length).fill(0);

// Genera los jugadores en el HTML
const storiesContainer = document.getElementById("storiesContainer");
jugadores.forEach((jugador, i) => {
  const storyDiv = document.createElement("div");
  storyDiv.className = "story";
  storyDiv.setAttribute("onclick", `openModal('${jugador.nombre}', '${jugador.pos}', currentImgs[${i}])`);
  storyDiv.innerHTML = `
    <div class="story-img-wrapper">
      <img id="img${i}" src="${currentImgs[i]}" alt="${jugador.nombre}">
    </div>
    <p>${jugador.nombre}</p>
  `;
  storiesContainer.appendChild(storyDiv);
});

// Transición de imágenes de izquierda a derecha
function rotarImagenes() {
  for (let i = 0; i < imgs.length; i++) {
    const imgEl = document.getElementById("img"+i);
    imgEl.style.left = "80px";
    setTimeout(() => {
      imgIdx[i] = (imgIdx[i] + 1) % imgs[i].length;
      currentImgs[i] = imgs[i][imgIdx[i]];
      imgEl.src = currentImgs[i];
      imgEl.style.left = "-80px";
      setTimeout(() => {
        imgEl.style.left = "0px";
      }, 50);
    }, 500);
  }
}
setInterval(rotarImagenes, 2000);

// Botones de navegación tipo Netflix
document.getElementById("btnLeft").onclick = () => {
  storiesContainer.scrollBy({left: -100, behavior: "smooth"});
};
document.getElementById("btnRight").onclick = () => {
  storiesContainer.scrollBy({left: 100, behavior: "smooth"});
};

function openModal(name, pos, img) {
  document.getElementById("playerName").innerText = name;
  document.getElementById("playerPos").innerText = pos;
  document.getElementById("playerImg").src = img;
  document.getElementById("playerModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("playerModal").style.display = "none";
}

let jugadorActual = 0;

// Resalta el jugador actual
function resaltarJugador(idx) {
  document.querySelectorAll('.story').forEach((el, i) => {
    if (i === idx) {
      el.style.transform = "scale(1.18)";
      el.style.boxShadow = "0 0 16px 2px var(--dorado)";
      el.style.zIndex = "2";
    } else {
      el.style.transform = "scale(1)";
      el.style.boxShadow = "none";
      el.style.zIndex = "1";
    }
  });
}

// Avanza automáticamente cada 2 segundos y resalta el jugador
function avanzarJugador() {
  jugadorActual = (jugadorActual + 1) % jugadores.length;
  const story = storiesContainer.children[jugadorActual];
  if (story) {
    story.scrollIntoView({behavior: "smooth", inline: "center"});
    resaltarJugador(jugadorActual);
  }
}
setInterval(avanzarJugador, 2000);

// Inicializa resaltado al cargar
window.onload = () => {
  resaltarJugador(jugadorActual);
};