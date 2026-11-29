const rpg=require("../../lib/rpg-service");
const rules=require("../../lib/game-rules");
module.exports={name:"buy",alias:["buy","purchase"],desc:"Comprar herramientas",usage:"comprar <artículo>",category:"RPG",react:"💰",start:async(Yaka,m,{prefix,text,args})=>{
const eco=require("../../lib/economy-service");
if(!eco.enabled()) return eco.unavailable(m);
const result=await eco.buy(m.sender,text);
if(!result.ok) return m.reply(({item:"Artículo inválido. Consulta "+prefix+"tienda.",inventory:"Registra tu inventario con "+prefix+"registrar.",apple:"Necesitas una manzana dorada.",funds:"No tienes monedas suficientes."})[result.reason]||"No se pudo completar la compra.");
return m.reply(result.gold?"✅ Recibiste 100,000 monedas por una manzana dorada.":"✅ Compraste "+result.item.name+" por "+result.item.price+" monedas.");
}};
