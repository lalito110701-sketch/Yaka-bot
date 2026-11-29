"use strict";
// Puente temporal para los módulos CommonJS originales de Yaka.
const api = {};
Object.defineProperty(api, "initialize", {
  value(mod) {
    if (typeof mod.default !== "function") throw new Error("Baileys no expone makeWASocket");
    Object.assign(api, mod);
    // En versiones nuevas la generación de IDs utiliza otra interfaz.
    if (!api.generateMessageID && api.generateMessageIDV2) {
      api.generateMessageID = () => api.generateMessageIDV2();
    }
  }
});
module.exports = api;
