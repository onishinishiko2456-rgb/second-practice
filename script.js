const targets=document.querySelectorAll(".targets");
const surprise=document.querySelector(".surprise");
let trueX=0;
let trueY=0;
let currentX =0;
let currentY=0;

targets.addEventListener("pointermove", (e)=>{
    trueX = e.clientX;
    trueY = e.clientY + 20;
});

function animate() {
    currentX += (trueX-currentX)*0.1;
    currentY += (trueY-currentY)*0.1;

    surprise.style.transform=`translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(animate);
};

animate();

targets.addEventListener("mouseenter", ()=>{
    surprise.classList.toggle(".shadow");
});

targets.addEventListener("mouseleave", ()=>{
    surprise.classList.toggle(".shadow");
});