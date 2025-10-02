
function generatePyramid(container, levels=6){
for(let i=1;i<=levels;i++){
const nivel=document.createElement("div");
nivel.classList.add("nivel");


for(let j=0;j<i;j++){
  const card=document.createElement("div");
  card.classList.add("card");
  card.innerHTML=`
    <div class="rating">${80+Math.floor(Math.random()*20)}</div>
    <div class="player-img"></div>
    <div class="name">Player ${i}-${j+1}</div>`;
  nivel.appendChild(card);
}

container.appendChild(nivel);


}
}
