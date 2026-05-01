/* ===== LUCES ===== */
const lightsContainer = document.getElementById("lights");
const totalLights = 60;
let lights = [];

for(let i=0;i<totalLights;i++){
    const light = document.createElement("div");
    light.classList.add("light");
    light.innerHTML = "❤️";

    const angle = (i / totalLights) * Math.PI * 2;

    const x = 300 + Math.cos(angle) * 300;
    const y = 90 + Math.sin(angle) * 100;

    light.style.left = x + "px";
    light.style.top = y + "px";

    lightsContainer.appendChild(light);
    lights.push(light);
}

/* ENCENDER LUCES */
let index = 0;

function encender(){
    if(index < lights.length){
        lights[index].classList.add("on");
        index++;
        setTimeout(encender,60);
    }else{
        document.getElementById("signText").style.opacity="1";
    }
}

setTimeout(encender,800);

/* ===== MODAL IMÁGENES ===== */
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const close = document.getElementById("close");

document.querySelectorAll(".img-click").forEach(img=>{
    img.onclick = ()=>{
        modal.style.display = "flex";
        modalImg.src = img.src;
    }
});

close.onclick = ()=> modal.style.display="none";

modal.onclick = (e)=>{
    if(e.target !== modalImg){
        modal.style.display="none";
    }
}

/* ===== CORAZONES ===== */
function crearCorazon(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*window.innerWidth + "px";
    heart.style.top = "90%";
    heart.style.fontSize = (20 + Math.random()*25)+"px";
    heart.style.animationDuration = (4 + Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),8000);
}

setInterval(crearCorazon,300);