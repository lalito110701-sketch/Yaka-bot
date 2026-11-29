const eco=require("../../lib/economy-service");
module.exports={name:"wallet",alias:["wallet"],desc:"Consultar saldo de la cartera",usage:"saldo",category:"Economy",react:"💲",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
const b=await eco.balance(m.sender);
return m.reply("💳 *Cartera virtual*\n💰 "+b.wallet+" monedas\nBanco: "+prefix+"banco\nDepositar: "+prefix+"depositar <cantidad>");
}};
