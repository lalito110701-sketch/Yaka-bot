const eco=require("../../lib/economy-service");
const rules=require("../../lib/game-rules");
module.exports={name:"rob",alias:["rob"],desc:"Juego ficticio de robo de monedas",usage:"robo @usuario",category:"Economy",react:"💶",start:async(Yaka,m,{prefix,text,mentionByTag})=>{
// Se conserva el comando, pero no se permite quitar saldo a terceros sin consentimiento.
return m.reply("El juego de robo está deshabilitado mientras se incorpora un sistema de participación voluntaria. Tus monedas virtuales están protegidas.");
}};
