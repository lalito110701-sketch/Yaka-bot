const rpg=require("../../lib/rpg-service");
const rules=require("../../lib/game-rules");
module.exports={name:"reg-inv",alias:["register-inv"],desc:"Registrar inventario",usage:"registrar",category:"RPG",react:"📦",start:async(Yaka,m,{prefix,text,args})=>{
const created=await rpg.register(m.sender);
return m.reply((created?"📦 Inventario creado.":"Ya tienes un inventario.")+" Consulta "+prefix+"inventario.");
}};
