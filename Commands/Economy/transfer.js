const eco=require("../../lib/economy-service");
module.exports={name:"transfer",alias:["give"],desc:"Transferir monedas virtuales",usage:"transferir <cantidad> @usuario",category:"Economy",react:"💴",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!eco.enabled()) return eco.unavailable(m);
const recipient=m.quoted?.sender || mentionByTag?.[0];
const result=await eco.transfer(m.sender,recipient,String(text||"").trim().split(/\s+/)[0]);
if(!result.ok) return m.reply(result.reason==="recipient"?"Menciona a otro usuario o responde a su mensaje.":result.reason==="amount"?"Usa "+prefix+"transferir 100 @usuario.":"No tienes monedas suficientes.");
return m.reply("✅ Transferencia de "+result.n+" monedas virtuales completada.");
}};
