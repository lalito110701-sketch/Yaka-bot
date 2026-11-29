const rpg=require("../../lib/rpg-service");
const rules=require("../../lib/game-rules");
module.exports={name:"hunt2",alias:["hunt3"],desc:"Recolectar recursos con una herramienta",usage:"minar <herramienta>",category:"RPG",react:"🔨",start:async(Yaka,m,{prefix,text,args})=>{
const inv=await rpg.inventory(m.sender);
if(!inv) return m.reply("Registra tu inventario con "+prefix+"registrar.");
const raw=String(text||args?.[0]||"").trim();
if(!raw) return m.reply(["⛏️ *Elige una herramienta*",...Object.entries(rules.tools).map(([k,v])=>v.name+" ("+inv[k]+") — "+prefix+"minar "+v.alias)].join("\n"));
const result=await rpg.mine(m.sender,raw);
if(!result.ok) return m.reply(result.reason==="tool"?"Herramienta inválida. Consulta "+prefix+"minar.":"No tienes esa herramienta. Consulta "+prefix+"tienda.");
const a=result.reward;
return m.reply(["⛏️ *RESULTADO DE MINERÍA*","Herramienta consumida: "+rules.tools[result.key].name,"Madera: "+a.wood,"Piedra: "+a.stone,"Hierro: "+a.iron,"Diamantes: "+a.diamonds,a.goldenApple?"🍎 ¡Encontraste una manzana dorada!":""].filter(Boolean).join("\n"));
}};
