const rpg=require("../../lib/rpg-service");
const rules=require("../../lib/game-rules");
module.exports={name:"shop",alias:["store"],desc:"Consultar tienda del juego",usage:"tienda",category:"RPG",react:"🛍️",start:async(Yaka,m,{prefix,text,args})=>{
return m.reply(["🛍️ *TIENDA DE YAKA*",...Object.values(rules.tools).map(item=>item.name+" — "+item.price+" monedas · "+prefix+"comprar "+item.alias),"100,000 monedas — 1 manzana dorada · "+prefix+"comprar oro"].join("\n"));
}};
