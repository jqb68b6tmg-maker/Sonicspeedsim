
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2.5d');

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

loop();body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: linear-gradient(#5fd2ff, #43b047);
    color: white;
    text-align: center;
}

#title {
    background: #003c8f;
    padding: 15px;
    font-size: 32px;
    font-weight: bold;
}

#stats {
    background: #0d1f5b;
    padding: 10px;
    display: flex;
    justify-content: center;
    gap: 20px;
    font-size:
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player = {
    x: 100,
    y: 250,
    size: 30,
    speed: 5,
    rings: 0,
    rsr: 0
};

let up = false, down = false, left = false, right = false;

let rings = [];
let stars = [];

function spawnRing() {
    rings.push({
        x: Math.random() * 850 + 20,
        y: Math.random() * 450 + 20
    });
}

function spawnStar() {
    stars.push({
        x: Math.random() * 850 + 20,
        y: Math.random() * 450 + 20
    });
}

for (let i = 0; i < 40; i++) spawnRing();
for (let i = 0; i < 10; i++) spawnStar();

function update() {
    if (up) player.y -=    if (down) player.y += player.speed;
    if (left) player.x -= player.speed;
    if (right) player.x += player.speed;

    player.x = Math.max(0, Math.min(canvas.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height, player.y));

    rings.forEach((r, i) => {
        let dx = player.x - r.x;
        let dy = player.y - r.y;
        if (Math.sqrt(dx * dx + dy * dy) < 35) {
            player.rings++;
            if (player.rings % 10 === 0) player.speed++;
            rings.splice(i, 1);
            spawnRing();
        }
    });

    stars.forEach((s, i) => {
        let dx = player.x - s.x;
        let dy = player.y - s.y;
        if (Math.sqrt(dx * dx + dy * dy) < 35) {
            player.rsr++;
            stars.splice(i, 1);
            spawnStar();
        }
    });

    document.getElementById('rings').innerText = "Rings: " + player.rings;
    document.getElementById('rsr').innerText = "Red Star Rings: " + player.rsr;
    document.getElementById('speed').innerText = "Speed: " + player.speed;

    if (player.rsr >= 10 && !window.shadow) {
        alert("Unlocked Shadow!");
        window.shadow = true;
    }

    if (player.rings >= 30 && !window.gold) {
        alert("Unlocked Gold Sonic!");
        window.gold = true;
    }

    if (player.rings >= 50 && !window.hyper) {
        alert("Unlocked Hyper Sonic!");
        window.hyper = true;
    }

    if (player.rings >= 50 && player.rsr >= 10 && !window.ss2) {
        alert("FINAL EVENT COMPLETE! SUPER SONIC 2 UNLOCKED!");
        window.ss2 = true;
    }
}

function draw() {
    ctx.clearRect(0, 0, 900, 500);

    // Draw rings
    rings.forEach(r => {
        ctx.beginPath();
        ctx.strokeStyle = "gold";
        ctx.lineWidth = 5;
        ctx.arc(r.x, r.y, 12, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Draw red star rings
    stars.forEach(s => {
        ctx.fillStyle = "red";
        ctx.beginPath();
        ctx.arc(s.x, s.y, 10, 0, Math.PI * 2);
        ctx.fill();
    });

    // Draw player (Sonic)
    ctx.fillStyle = "blue";
    ctx.beginPath();
    ctx.arc(player.x, player.y, 30, 0, Math.PI * 2);
    ctx.fill();

    // Speed trail
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    for (let i = 1; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(player.x - i * 12, player.y, 25 - i * 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: linear-gradient(#5fd2ff, #43b047);
    overflow: hidden;
    color: white;
    text-align: center;
    perspective: 800px;
}

#title {
    background: #003c8f;
    padding: 15px;
    font-size: 32px;
    font-weight: bold;
    transform: translateZ(0);
}

#stats {
    background: #0d1f5b;
    padding: 10px;
    display: flex;
    justify-content: center;
    gap: 20px;
    font-size: 20px;
    transform: translateZ(0);
}

#event {
    background: #16307a;
    margin: 10px;
    padding: 10px;
    border-radius: 12px;
    transform: translateZ(0);
}

canvas {
    background: linear-gradient(#78d7ff, #4caf50);
    border: 4px solid white;
    max-width: 95vw;
    transform: translateZ(-50px);
}

#controls {
    margin-top: 10px;
}
button {
    font-size: 24px;
    padding: 10px 20px;
    margin: 5px;
    border-radius: 10px;
}const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player = {
    x: 100,
    y: 250,
    size: 30,
    speed: 5,
    rings: 0,
    rsr: 0
};

let up = false, down = false, left = false, right = false;

let rings = [];
let stars = [];

function spawnRing() {
    rings.push({
        x: Math.random() * 850 + 20,
        y: Math.random() * 450 + 20
    });
}

function spawnStar() {
    stars.push({
        x: Math.random() * 850 + 20,
        y: Math.random() * 450 + 20
    });
}

for (let i = 0; i < 40; i++) spawnRing();
for (let i = 0; i < 10; i++) spawnStar();

function update() {
    if (up) player.y -= player.speed;
    if (down) player.y += player.speed;
    if (left) player.x -= player.speed;
    if (right) player.x += player.speed;

    player.x = Math.max(0, Math.min(canvas.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height, player.y));

    rings.forEach((r, i) => {
        let dx = player.x - r.x;
        let dy = player.y - r.y;
        if (Math.sqrt(dx * dx + dy * dy) < 35) {
            player.rings++;
            if (player.rings % 10 === 0) player.speed++;
            rings.splice(i, 1);
            spawnRing();
        }
    });

    stars.forEach((s, i) => {
        let dx = player.x - s.x;
        let dy = player.y - s.y;
        if (Math.sqrt(dx * dx + dy * dy) < 35) {
            player.rsr++;
            stars.splice(i, 1);
            spawnStar();
        }
    });

    document.getElementById('rings').innerText = "Rings: " + player.rings;
    document.getElementById('rsr').innerText = "Red Star Rings: " + player.rsr;
    document.getElementById('speed').innerText = "Speed: " + player.speed;

    if (player.rsr >= 10 && !window.shadow) {
        alert("Unlocked Shadow!");
        window.shadow = true;
    }

    if (player.rings >= 30 && !window.gold) {
        alert("Unlocked Gold Sonic!");
        window.gold = true;
    }

    if (player.rings >= 50 && !window.hyper) {
        alert("Unlocked Hyper Sonic!");
        window.hyper = true;
    }

    if (player.rings >= 50 && player.rsr >= 10 && !window.ss2) {
        alert("FINAL EVENT COMPLETE! SUPER SONIC 2 UNLOCKED!");
        window.ss2 = true;
    }
}

function draw() {
    ctx.clearRect(0, 0, 900, 500);

    // Draw background (slightly behind)
    ctx.fillStyle = "rgba(100, 200, 255, 0.3)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw rings
    rings.forEach(r => {
        ctx.beginPath();
        ctx.strokeStyle = "gold";
        ctx.lineWidth = 5;
        ctx.arc(r.x, r.y, 12, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Draw red star rings
    stars.forEach(s => {
        ctx.fillStyle = "red";
        ctx.beginPath();
        ctx.arc(s.x, s.y, 10, 0, Math.PI * 2);
        ctx.fill();
    });

    // Draw player (Sonic)
    ctx.fillStyle = "blue";
    ctx.beginPath();
    ctx.arc(player.x, player.y, 30, 0, Math.PI * 2);
   ctx.fill();

    // Speed trail (keeps 2D sense but adds motion)
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    for (let i = 1; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(player.x - i * 12, player.y, 25 - i * 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();