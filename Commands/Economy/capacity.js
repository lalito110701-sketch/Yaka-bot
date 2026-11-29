const eco=require("../../lib/economy-service");
module.exports={name:"capacity",alias:["capacity"],desc:"Ampliar capacidad del banco",usage:"capacidad 1/2/3",category:"Economy",react:"📊",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!String(text||"").trim()) return m.reply("🏦 *Ampliación de capacidad*\n1. +1,000 espacios por 100 monedas\n2. +10,000 por 1,000 monedas\n3. +100,000 por 10,000 monedas\nUso: "+prefix+"capacidad 1");
if(!eco.enabled()) return eco.unavailable(m);
const result=await eco.upgrade(m.sender,text);
if(!result.ok) return m.reply(result.reason==="amount"?"Elige una opción del 1 al 3.":"No tienes monedas suficientes.");
return m.reply("✅ Capacidad ampliada en "+result.capacity+" espacios por "+result.cost+" monedas.");
}};
