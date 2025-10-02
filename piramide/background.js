// background.js → Efectos del fondo (gradientes, partículas, etc.)

function initBackground(){
document.body.style.background="radial-gradient(circle at 50% 30%, rgba(255,200,50,.08), transparent 70%), #0b0b0f";

// Generar partículas brillantes
for(let i=0;i<25;i++){
const p=document.createElement("div");
p.style.position="absolute";
p.style.width="6px";
p.style.height="6px";
p.style.borderRadius="50%";
p.style.background="#FFD700";
p.style.opacity="0.8";
p.style.left=Math.random()*100+"vw";
p.style.top=Math.random()*100+"vh";
p.style.boxShadow="0 0 10px 2px rgba(255,215,0,0.6)";
p.style.animation=`floatUp ${4+Math.random()*6}s linear infinite`;
document.body.appendChild(p);
}

// Animación flotante
const style=document.createElement("style");
style.textContent=`
    @keyframes floatUp {
      0%{ transform:translateY(0); opacity:0.9 }
      70%{ opacity:1 }
      100%{ transform:translateY(-120vh); opacity:0 }
    }`;
document.head.appendChild(style);
}
