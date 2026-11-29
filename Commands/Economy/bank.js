const eco=require("../../lib/economy-service");
module.exports={name:"bank",alias:["bank"],desc:"Consultar saldo bancario",usage:"banco",category:"Economy",react:"🏦",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
const b=await eco.balance(m.sender);
return m.reply("🏦 *Banco virtual*\nSaldo: "+b.bank+" / "+b.bankCapacity+" monedas\nRetirar: "+prefix+"retirar <cantidad>\nCapacidad: "+prefix+"capacidad");
}};
