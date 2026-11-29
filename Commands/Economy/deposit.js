const eco=require("../../lib/economy-service");
module.exports={name:"deposit",alias:["deposit"],desc:"Depositar monedas en el banco",usage:"depositar <cantidad|todo>",category:"Economy",react:"💵",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!eco.enabled()) return eco.unavailable(m);
const result=await eco.move(m.sender,text,"deposit");
if(result.reason==="amount") return m.reply("Usa "+prefix+"depositar <cantidad positiva|todo>"+".");
if(!result.ok) return m.reply("Fondos insuficientes o capacidad bancaria excedida.");
return m.reply("✅ Depositaste "+result.n+" monedas virtuales.");
}};
