const { mk } = require("../../Database/dataschema.js");
module.exports = {
  name:"welcome", alias:["welcomemess","welcomeswitch"], desc:"Configurar bienvenidas y despedidas", category:"Group", usage:"bienvenida activar/desactivar", react:"✨",
  start: async (Yaka,m,{prefix,isAdmin,args}) => {
    if (!m.isGroup) return m.reply(mess.grouponly);
    if (!isAdmin) return m.reply(mess.useradmin);
    const mode = String(args[0] || "").toLowerCase();
    const on = ["on","activar"].includes(mode);
    const off = ["off","desactivar"].includes(mode);
    if (!on && !off) return m.reply("Usa " + prefix + "bienvenida activar o " + prefix + "bienvenida desactivar.");
    await mk.updateOne({id:m.from}, {$set:{switchWelcome:on?"true":"false"}}, {upsert:true});
    return m.reply(on ? "✨ Bienvenidas y despedidas activadas." : "Bienvenidas y despedidas desactivadas.");
  }
};
