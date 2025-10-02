// lines.js → Dibuja conexiones luminosas

function connectCards(){
const svg=document.getElementById("svgLines");
const niveles=document.querySelectorAll(".nivel");

// Limpiar líneas previas (pero conservar gradiente)
svg.innerHTML='<defs>'+svg.querySelector("defs").innerHTML+'</defs>';

niveles.forEach((nivel,idx)=>{
if(idx<niveles.length-1){
const next=niveles[idx+1].children;
const current=nivel.children;


  for(let i=0;i<current.length;i++){
    const cRect=current[i].getBoundingClientRect();
    const cX=cRect.left+cRect.width/2+window.scrollX;
    const cY=cRect.bottom+window.scrollY;

    // conecta cada card con dos de abajo
    const targets=[i, i+1].filter(t=>t<next.length);
    targets.forEach(t=>{
      const nRect=next[t].getBoundingClientRect();
      const nX=nRect.left+nRect.width/2+window.scrollX;
      const nY=nRect.top+window.scrollY;
      const line=document.createElementNS("http://www.w3.org/2000/svg","line");
      line.setAttribute("x1",cX);line.setAttribute("y1",cY);
      line.setAttribute("x2",nX);line.setAttribute("y2",nY);
      line.classList.add("link");
      svg.appendChild(line);
    });
  }
}


});
}
