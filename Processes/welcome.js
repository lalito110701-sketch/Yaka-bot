const { mk } = require("../Database/dataschema.js");

module.exports = async (Yaka, anu) => {
  try {
    if (!["add", "remove"].includes(anu.action)) return;
    const settings = await mk.findOne({ id: anu.id });
    if (settings?.switchWelcome !== "true") return;
    const metadata = await Yaka.groupMetadata(anu.id);
    const desc = metadata.desc || "Sin descripción";
    for (const num of anu.participants || []) {
      const mention = "@" + num.split("@")[0];
      const caption = anu.action === "add"
        ? `¡Hola, ${mention}!\n\nTe damos la bienvenida a *${metadata.subject}*.\n\n*🌀 Descripción del grupo 🌀*\n\n${desc}\n\n¡Gracias por unirte!`
        : `${mention} ha salido del grupo.`;
      let photo;
      try { photo = await Yaka.profilePictureUrl(num, "image"); }
      catch { photo = global.botImage4; }
      await Yaka.sendMessage(anu.id, photo
        ? { image: { url: photo }, caption, mentions: [num] }
        : { text: caption, mentions: [num] });
    }
  } catch (err) {
    console.error("Error al enviar la bienvenida o despedida:", err.message);
  }
};
