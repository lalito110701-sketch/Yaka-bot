const eco=require("../../lib/economy-service");
module.exports={name:"withdraw",alias:["withdraw"],desc:"Retirar monedas del banco",usage:"retirar <cantidad|todo>",category:"Economy",react:"💳",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!eco.enabled()) return eco.unavailable(m);
const result=await eco.move(m.sender,text,"withdraw");
if(result.reason==="amount") return m.reply("Usa "+prefix+"retirar <cantidad positiva|todo>"+".");
if(!result.ok) return m.reply("Fondos insuficientes o capacidad bancaria excedida.");
return m.reply("✅ Retiraste "+result.n+" monedas virtuales.");
}};
