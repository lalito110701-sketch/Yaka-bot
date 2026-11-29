const canvacord=require('canvacord')
const {fetchBuffer}=require("../../lib/Function")
module.exports={
    name: "rank",
    alias: ["rank"],
    desc: "Consultar nivel y experiencia",
    cool:3,
    react:"🔮️",
    category: "General",
    start: async(Yaka, m,{text,pushName,sender}) => {
        const userq = await Levels.fetch(m.sender, "bot");
const levelRole = userq.level
var role = 'Ciudadano'
if (levelRole <= 2) {
 var role = 'Principiante'
} else if (levelRole <= 4) {
 var role = 'Espíritu oscuro'
} else if (levelRole <= 6) {
 var role = 'Infernal'
}else if (levelRole <= 8) {
 var role = 'Abominación'
}else if (levelRole <= 10) {
 var role = 'Demonio' 
}else if (levelRole <= 12) {
 var role = 'Archidemonio'
} else if (levelRole <= 14) {
 var role = 'Señor infernal'
} else if (levelRole <= 16) {
 var role = 'Rey demonio'
} else if (levelRole <= 18) {
 var role = 'Emperador demonio'
} else if (levelRole <= 20) {
 var role = 'Señor oscuro'
} else if (levelRole <= 22) {
 var role = 'Emperador de las sombras'
} else if (levelRole <= 24) {
 var role = 'Emperador del fuego infernal'
} else if (levelRole <= 26) {
 var role = 'Soberano demoníaco'
} else if (levelRole <= 28) {
 var role = 'Rey infernal'
} else if (levelRole <= 30) {
 var role = 'Emperador del inframundo'
} else if (levelRole <= 32) {
 var role = 'Príncipe de las tinieblas'
} else if (levelRole <= 34) {
 var role = 'Señor del inframundo'
} else if (levelRole <= 36) {
 var role = 'Señor demonio supremo'
} else if (levelRole <= 38) {
 var role = 'Maestro del infierno'
} else if (levelRole <= 40) {
 var role = 'Emperador de los reinos oscuros'
} else if (levelRole <= 42) {
 var role = 'Señor de las llamas'
} else if (levelRole <= 44) {
 var role = 'Señor de las sombras'
} else if (levelRole <= 46) {
 var role = 'Emperador infernal'
} else if (levelRole <= 48) {
 var role = 'General demonio'
}else if (levelRole <= 50) {
 var role = 'Rey infernal supremo'
}else if (levelRole <= 52) {
 var role = 'Señor del infierno'
}else if (levelRole <= 54) {
 var role = 'Caudillo demoníaco'
}else if (levelRole <= 56) {
 var role = 'Supremo'
}else if (levelRole <= 58) {
 var role = 'Emperador'
}else if (levelRole <= 60) {
 var role = 'Yaksa'
}else if (levelRole <= 62) {
 var role = 'Vampiro ancestral'
}else if (levelRole <= 64) {
 var role = 'Rey del fuego infernal'
}else if (levelRole <= 66) {
 var role = 'Señor demoníaco supremo'
}else if (levelRole <= 68) {
 var role = 'Gobernante venerado'
}else if (levelRole <= 70) {
 var role = 'Gobernante divino'
}else if (levelRole <= 72) {
 var role = 'Gobernante eterno'
}else if (levelRole <= 74) {
 var role = 'Primordial'
}else if (levelRole <= 76) {
 var role = 'Señor primordial'
}else if (levelRole <= 78) {
 var role = 'Emperador primordial'
}else if (levelRole <= 80) {
 var role = 'El original'
}else if (levelRole <= 100) {
 var role = 'Leyenda suprema'
}
		let disc = m.sender.substring(3, 7)
			let textr = "";
            if (pushName) {
             textr += `*${pushName}#${disc}* — Experiencia\n\n`
			} else {
				textr += `*${m.sender}#${disc}* — Experiencia\n\n`
			}
			textr += `*🎯️ XP*: ${userq.xp} / ${Levels.xpFor(userq.level + 1)}\n*❤️ Nivel*: ${userq.level}\n*🔮️ Rango*: ${role}`

			try {
                    ppuser = await Yaka.profilePictureUrl(m.sender, 'image')
                } catch {
                    pppuser = 'https://www.linkpicture.com/q/IMG-20220118-WA0387.png'
                    ppuser=await fetchBuffer(pppuser)

                }
                const randomHexs = `#${(Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0')}`
                const randomHex = `#${(Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0')}`
                const randomHexz = `#${(Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0')}`

			                const rank = new canvacord.Rank()
                    .setAvatar(ppuser)
                    .setLevel(userq.level)
                    .setLevelColor(randomHexs, randomHex)
                    .setCurrentXP(userq.xp)
                    .setOverlay(randomHex, 100, false)
                    .setRequiredXP(Levels.xpFor(userq.level + 1))
                    .setProgressBar(randomHexs, 'COLOR')
				    .setRank(0, role, false)
                    .setBackground('COLOR', randomHexz)
                    .setUsername(pushName)
                    .setDiscriminator(disc)
                rank.build().then(async(data)=>{
					Yaka.sendMessage(m.from,{image:data,caption:textr},{quoted:m})
  })

    }
}
