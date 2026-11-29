const eco=require("../../lib/economy-service");
module.exports={name:"leaderboard",alias:["lb"],desc:"Consultar clasificación de carteras",usage:"clasificacion",category:"Economy",react:"📈",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
const list=await eco.leaderboard();
if(!list?.length) return m.reply("Aún no hay jugadores en la clasificación.");
const rows=list.map((p,i)=>(i+1)+". @"+String(p.userID).split("@")[0]+" — "+p.wallet+" monedas");
return Yaka.sendMessage(m.from,{text:"🏆 *Clasificación virtual*\n"+rows.join("\n"),mentions:list.map(p=>p.userID)},{quoted:m});
}};
