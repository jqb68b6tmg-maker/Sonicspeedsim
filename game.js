
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player = {
 x:100,
 y:250,
 size:30,
 speed:5,
 rings:0,
 redStars:0,
 character:"Sonic"
};

let moveUp=false;
let moveDown=false;
let moveLeft=false;
let moveRight=false;

let keys={};

let rings=[];
let redStars=[];

function spawnRing(){
 rings.push({
  x:Math.random()*850,
  y:Math.random()*450
 });
}

function spawnRedStar(){
 redStars.push({
  x:Math.random()*850,
  y:Math.random()*450
 });
}

for(let i=0;i<25;i++) spawnRing();
for(let i=0;i<5;i++) spawnRedStar();

document.addEventListener('keydown',e=>{
 keys[e.key]=true;
});

document.addEventListener('keyup',e=>{
 keys[e.key]=false;
});

function update(){

 if(keys["ArrowUp"]||moveUp) player.y-=player.speed;
 if(keys["ArrowDown"]||moveDown) player.y+=player.speed;
 if(keys["ArrowLeft"]||moveLeft) player.x-=player.speed;
 if(keys["ArrowRight"]||moveRight) player.x+=player.speed;

 rings.forEach((ring,index)=>{
  let dx=player.x-ring.x;
  let dy=player.y-ring.y;

  if(Math.sqrt(dx*dx+dy*dy)<30){
   player.rings++;
   if(player.rings%10===0){
    player.speed+=1;
   }
   rings.splice(index,1);
   spawnRing();
  }
 });

 redStars.forEach((star,index)=>{
  let dx=player.x-star.x;
  let dy=player.y-star.y;

  if(Math.sqrt(dx*dx+dy*dy)<30){
   player.redStars++;
   redStars.splice(index,1);
   spawnRedStar();
  }
 });

 document.getElementById("rings").innerText="Rings: "+player.rings;
 document.getElementById("redstars").innerText="Red Star Rings: "+player.redStars;
 document.getElementById("character").innerText="Character: "+player.character;

 checkEvent();
}

function checkEvent(){
 if(player.rings>=50 && player.speed>=15 && player.redStars>=10){
  alert("You unlocked SUPER SONIC 2!");
 }
 else if(player.speed>=15){
  alert("Challenge 3 Complete! Hypersonic Unlocked!");
 }
}

function buyCharacter(name,cost){
 if(player.rings>=cost){
  player.rings-=cost;
  player.character=name;
  alert(name+" unlocked!");
 }
 else{
  alert("Not enough rings!");
 }
}

function draw(){
 ctx.clearRect(0,0,900,500);

 rings.forEach(r=>{
  ctx.beginPath();
  ctx.strokeStyle="gold";
  ctx.lineWidth=5;
  ctx.arc(r.x,r.y,12,0,Math.PI*2);
  ctx.stroke();
 });

 redStars.forEach(r=>{
  ctx.fillStyle="red";
  ctx.beginPath();
  ctx.arc(r.x,r.y,10,0,Math.PI*2);
  ctx.fill();
 });

 ctx.fillStyle="blue";
 ctx.beginPath();
 ctx.arc(player.x,player.y,30,0,Math.PI*2);
 ctx.fill();

 ctx.fillStyle="white";
 for(let i=1;i<6;i++){
  ctx.beginPath();
  ctx.arc(player.x-(i*10),player.y,20-i*2,0,Math.PI*2);
  ctx.fill();
 }
}

function loop(){
 update();
 draw();
 requestAnimationFrame(loop);
}

loop();
