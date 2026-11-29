const axios = require("axios")

module.exports = {
    name: "couplepp",
    alias: ["ppcouple"],
    desc: "Obtener imágenes de perfil en pareja",
    react: "💞",
    category: "Core",
    start: async(Yaka, m,{pushName,prefix}) => {
        let shibam = await axios.get('https://neko-couple-api.onrender.com');
        Yaka.sendMessage(m.from, { image: { url: shibam.data.male }, caption: `_Para él..._` }, { quoted: m })
        Yaka.sendMessage(m.from, { image: { url: shibam.data.female }, caption: `_Para ella..._` }, { quoted: m })

    }
}
