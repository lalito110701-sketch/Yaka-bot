"use strict";
const tools = Object.freeze({
  woodenaxe:{name:"Hacha de madera",alias:"madera",price:250},
  stonepickaxe:{name:"Pico de piedra",alias:"piedra",price:500},
  ironpickaxe:{name:"Pico de hierro",alias:"hierro",price:2000},
  diamondpickaxe:{name:"Pico de diamante",alias:"diamante",price:5000}
});
function amount(value, available) {
  const raw=String(value ?? "").trim().toLowerCase();
  const n=["all","todo"].includes(raw) ? available : /^\d+$/.test(raw) ? Number(raw) : NaN;
  return Number.isSafeInteger(n) && n>0 && n<=1000000000 ? n : null;
}
function toolKey(value) {
  const key=String(value ?? "").trim().toLowerCase();
  return Object.keys(tools).find(k=>k===key || tools[k].alias===key);
}
function loot(key, random=Math.random) {
  const n=(size,min=0)=>Math.floor(random()*size)+min;
  switch(key) {
    case "woodenaxe": return {wood:n(4,8),stone:n(2,2),iron:1,diamonds:0};
    case "stonepickaxe": return {wood:n(2,2),stone:n(2,4),iron:2,diamonds:1};
    case "ironpickaxe": return {wood:1,stone:n(2,4),iron:4,diamonds:2};
    case "diamondpickaxe": return {wood:0,stone:n(2,4),iron:4,diamonds:n(1001,7000),goldenApple:random()<=0.05?1:0};
    default: throw new Error("Herramienta inválida");
  }
}
function bankUpgrade(value) {
  const s=String(value??"").trim();
  if(["1","1000"].includes(s)) return {capacity:1000,cost:100};
  if(["2","10000"].includes(s)) return {capacity:10000,cost:1000};
  if(["3","100000"].includes(s)) return {capacity:100000,cost:10000};
  return null;
}
const inventoryFields=["wood","stone","iron","diamonds","goldenApple",...Object.keys(tools)];
function miningUpdate(key,reward) {
  if(!Object.hasOwn(tools,key)) throw new Error("Herramienta inválida");
  const inc={["inventory."+key]:-1};
  for(const [field,value] of Object.entries(reward)) {
    if(!["wood","stone","iron","diamonds","goldenApple"].includes(field) || !Number.isSafeInteger(value) || value<0) throw new Error("Recompensa inválida");
    if(value) inc["inventory."+field]=value;
  }
  return inc;
}
function direction(value) {
  const options={arriba:"up",abajo:"down",izquierda:"left",derecha:"right",up:"up",down:"down",left:"left",right:"right"};
  const key=String(value??"").toLowerCase();
  return Object.hasOwn(options,key)?options[key]:null;
}
function slotReward(a,b,c,d) {
  if(a===b && b===c && c===d) return 1000;
  if(a===b && b===c) return 100;
  if(a!==b && b!==c) return -50;
  if(a===b || b===c) return 20;
  if(a===c) return -20;
  return -50;
}
module.exports={tools,amount,toolKey,loot,bankUpgrade,inventoryFields,miningUpdate,direction,slotReward};
