function makeUpgrades(){
let list=[];
for(let i=0;i<50;i++){
list.push({
id:i,
x:Math.random()*2000,
y:Math.random()*2000,
cost:Math.floor(10*Math.pow(1.5,i)),
income:i+1,
bought:false,
req:i===0?null:i-1,
desc:"+"+(i+1)+" income"
});
}
return list;
}