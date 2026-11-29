"use strict";
(async () => {
  const api = await import("@whiskeysockets/baileys");
  const required = ["default", "DisconnectReason", "fetchLatestBaileysVersion", "generateForwardMessageContent", "prepareWAMessageMedia", "generateWAMessageFromContent", "downloadContentFromMessage", "jidDecode", "proto", "delay", "getContentType", "initAuthCreds", "BufferJSON", "extensionForMediaMessage", "extractMessageContent", "jidNormalizedUser", "normalizeMessageContent", "getBinaryNodeChild"];
  const missing = required.filter(name => api[name] == null);
  if (missing.length) throw new Error("Interfaces ausentes: " + missing.join(", "));
  if (!api.proto.Message?.AppStateSyncKeyData?.fromObject) throw new Error("Protobuf de sesión incompatible");
  const bridge = require("@adiwajshing/baileys");
  bridge.initialize(api);
  if (bridge.default !== api.default) throw new Error("Puente incompatible");
  console.log("Interfaces básicas de Baileys disponibles; sin conexión a WhatsApp.");
})().catch(error => { console.error(error.message); process.exitCode = 1; });
