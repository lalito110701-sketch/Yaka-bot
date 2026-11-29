const rpg=require("../../lib/rpg-service");
const rules=require("../../lib/game-rules");
module.exports={name:"inventory",alias:["inv","items"],desc:"Consultar inventario",usage:"inventario",category:"RPG",react:"💹",start:async(Yaka,m,{prefix,text,args})=>{
const inv=await rpg.inventory(m.sender);
if(!inv) return m.reply("Registra tu inventario con "+prefix+"registrar.");
return m.reply(["🐺 *INVENTARIO*","🍎 Manzanas doradas: "+inv.goldenApple,"🪵 Madera: "+inv.wood,"🪨 Piedra: "+inv.stone,"⚒ Hierro: "+inv.iron,"💎 Diamantes: "+inv.diamonds,"*Herramientas*",...Object.entries(rules.tools).map(([key,item])=>item.name+": "+inv[key])].join("\n"));
}};
