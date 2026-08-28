const c=document.getElementById("game");
const ctx=c.getContext("2d");
c.width=window.innerWidth;
c.height=window.innerHeight;

let player={x:100,y:100,speed:4};
let keys={};
let money=0,income=1,prestige=0,world=1,level=1,exp=0;

let upgrades=makeUpgrades();
loadGame();

document.addEventListener("keydown",e=>keys[e.key.toLowerCase()]=true);
document.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);

function update(){
if(keys["w"])player.y-=player.speed;
if(keys["s"])player.y+=player.speed;
if(keys["a"])player.x-=player.speed;
if(keys["d"])player.x+=player.speed;

money+=income/60*(1+prestige*0.1);
exp+=income/120;

if(exp>100){level++;exp=0;income+=level;}

if(keys[" "]){
money+=income*0.2;
}

checkWorldUnlock();
checkUpgrades();
}

function checkWorldUnlock(){
WORLDS.forEach(w=>{
if(money>=w.unlock){
world=w.id;
}
});
}

function checkUpgrades(){
upgrades.forEach(u=>{
let d=Math.hypot(player.x-u.x,player.y-u.y);
if(d<40){
show(u);
if(keys["e"]&&!u.bought&&money>=u.cost&&(u.req===null||upgrades[u.req].bought)){
money-=u.cost;
income+=u.income;
u.bought=true;
}
}
});
}

function show(u){
let t=document.getElementById("tooltip");
t.classList.remove("hidden");
t.innerText="Cost:"+u.cost+"\n"+u.desc+"\nPress E";
}

function prestigeReset(){
if(money>10000){
prestige++;
money=0;
income=1;
level=1;
upgrades=makeUpgrades();
}
}

function draw(){
ctx.clearRect(0,0,c.width,c.height);

ctx.fillStyle="cyan";
ctx.fillRect(player.x,player.y,20,20);

upgrades.forEach(u=>{
if(!u.bought){
ctx.fillStyle="yellow";
ctx.fillRect(u.x,u.y,15,15);
}
});
}

function ui(){
document.getElementById("money").innerText=Math.floor(money);
document.getElementById("income").innerText=income;
document.getElementById("world").innerText=world;
document.getElementById("prestige").innerText=prestige;
document.getElementById("level").innerText=level;
}

function loop(){
update();draw();ui();
requestAnimationFrame(loop);
}
loop();
