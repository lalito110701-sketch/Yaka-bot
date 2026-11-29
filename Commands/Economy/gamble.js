const eco=require("../../lib/economy-service");
const rules=require("../../lib/game-rules");
module.exports={name:"gamble",alias:["gamble"],desc:"Juego de direcciones con monedas virtuales",usage:"direccion 100 izquierda",category:"Economy",react:"💸",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
if(!eco.enabled()) return eco.unavailable(m);
const [raw,choice]=String(text||"").trim().split(/\s+/);
const n=rules.amount(raw), selected=rules.direction(choice);
if(!n || n<50 || !selected) return m.reply("Usa "+prefix+"direccion 100 izquierda/derecha/arriba/abajo. Mínimo: 50 monedas virtuales.");
const sides=["left","right","up","down"];
const won=sides[Math.floor(Math.random()*sides.length)]===selected;
const delta=won?n*2:-n;
if(!await eco.gameChange(m.sender,delta,n)) return m.reply("No tienes monedas virtuales suficientes.");
return m.reply(won?"Ganaste "+delta+" monedas virtuales.":"Perdiste "+n+" monedas virtuales.");
}};
