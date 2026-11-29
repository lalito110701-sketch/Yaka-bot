const eco=require("../../lib/economy-service");
const rules=require("../../lib/game-rules");
module.exports={name:"slot",alias:["slot"],desc:"Juego de símbolos con monedas virtuales",usage:"tragamonedas",category:"Economy",react:"🎰",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
const input=String(text||"").trim().toLowerCase();
if(["help","ayuda","money","premios"].includes(input)) return m.reply("Juego virtual de viernes a domingo. Requiere 100 monedas en la cartera. Resultados: +20, -20, +100, -50 o +1000 monedas.");
if(!eco.enabled()) return eco.unavailable(m);
if(![0,5,6].includes(new Date().getDay())) return m.reply("Disponible viernes, sábado y domingo.");
const symbols=["🥥","🍎","🍇"];
const [a,b,c,d]=Array.from({length:4},()=>symbols[Math.floor(Math.random()*symbols.length)]);
const delta=rules.slotReward(a,b,c,d);
if(!await eco.gameChange(m.sender,delta,100)) return m.reply("Necesitas 100 monedas virtuales en la cartera.");
return m.reply([a,b,c,d].join(" · ")+"\n"+(delta>0?"Ganaste ":"Perdiste ")+Math.abs(delta)+" monedas virtuales.");
}};
