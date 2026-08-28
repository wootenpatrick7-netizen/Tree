function saveGame(){
localStorage.setItem("idleSave",JSON.stringify({
money,income,prestige,level,world,upgrades
}));
}

function loadGame(){
let s=localStorage.getItem("idleSave");
if(s){
let data=JSON.parse(s);
money=data.money;
income=data.income;
prestige=data.prestige;
level=data.level;
world=data.world;
upgrades=data.upgrades;
}
}

setInterval(saveGame,2000);
