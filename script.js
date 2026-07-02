const no=document.getElementById("no");

const yes=document.getElementById("yes");

const popup=document.getElementById("popup");

let scale=1;

const kata=[

"Yakin? 🥺",

"Pokoknya gamau 😭",

"Masih marah? 😢",

"loh kok pindah 😔",

"Makanya jangan marah 😭",

"coba tangkep ❤️",

"yah pindah lagi 🥹",

"kamu harus maapin aku ❤️",

"Semangat Sayang 😭",

"Maafin yaa sayangku ❤️"

];

let index=0;

no.addEventListener("click",()=>{

scale+=0.15;

yes.style.transform=`scale(${scale})`;

index++;

if(index>=kata.length){

index=kata.length-1;

}

no.innerHTML=kata[index];

const box=document.querySelector(".button-box");

const maxX=box.clientWidth-170;

const maxY=box.clientHeight-70;

const x=Math.random()*maxX;

const y=Math.random()*maxY;

no.style.left=x+"px";

no.style.top=y+"px";

});

yes.addEventListener("click",()=>{

popup.classList.add("show");

createLove();

});

function createLove(){

for(let i=0;i<50;i++){

let love=document.createElement("div");

love.innerHTML="❤️";

love.style.position="fixed";

love.style.left=Math.random()*100+"vw";

love.style.top="100vh";

love.style.fontSize=(20+Math.random()*40)+"px";

love.style.transition="4s";

document.body.appendChild(love);

setTimeout(()=>{

love.style.top="-100px";

love.style.opacity="0";

},100);

setTimeout(()=>{

love.remove();

},4000);

}

}

const music=document.getElementById("bgMusic");

window.addEventListener("click",()=>{

music.play();

});