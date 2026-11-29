const eco=require("../../lib/economy-service");
module.exports={name:"daily",alias:["daily"],desc:"Recibir recompensa diaria",usage:"diario",category:"Economy",react:"💷",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!m.isGroup) return m.reply("Este comando solo funciona en grupos.");
if(!eco.enabled()) return eco.unavailable(m);
const result=await eco.daily(m.sender);
if(result.busy) return m.reply("Tu recompensa ya se está procesando.");
return m.reply(result.cd?"Ya reclamaste tu recompensa diaria. Vuelve en "+result.cdL+".":"🎉 Recibiste "+result.amount+" monedas virtuales.");
}};
