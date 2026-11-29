const axios = require('axios')
const fs = require('fs')

module.exports = {
    name: "botupdate",
    alias: ["update"],
    desc: "Consultar última actualización",
    react: "📅",
    category: "Core",
    
     start: async(Yaka, m,{pushName,prefix}) => {
        let picURL = fs.readFileSync('./Page/yaka.jpg')
        let repoInfo = await axios.get('https://api.github.com/repos/lalito110701-sketch/Yaka-bot')
        let repo = repoInfo.data
        let txt = `*Última actualización de YAKA BOT:*\n\n⭕️ ${repo.updated_at}\n\n*¡Mantén el bot actualizado!*`
        await Yaka.sendMessage(m.from,{image:picURL, caption:txt},{quoted:m});
    }
}
