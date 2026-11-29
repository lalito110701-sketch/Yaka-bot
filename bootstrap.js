"use strict";
async function main() {
  const modern = await import("@whiskeysockets/baileys");
  require("@adiwajshing/baileys").initialize(modern);
  require("./index.js");
}
main().catch(error => {
  console.error("No se pudo iniciar Yaka:", error.message);
  process.exitCode = 1;
});
