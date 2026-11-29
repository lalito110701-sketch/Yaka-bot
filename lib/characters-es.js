"use strict";
function list() {
  return Object.keys(global).filter(k => /^charID\d+$/.test(k) && global[k]?.botName)
    .map(k => ({id: Number(k.slice(6)), config: global[k]})).sort((a,b) => a.id-b.id);
}
function get(input) {
  const value = String(input ?? "").trim();
  if (!/^\d+$/.test(value)) return undefined;
  return list().find(c => c.id === Number(value));
}
function apply(input) {
  const selected = get(input) || get("0");
  if (!selected) throw new Error("No se encontró la configuración de Yaka");
  for (const [key, value] of Object.entries(selected.config)) {
    if (/^bot(Name|Video|Image[1-7])$/.test(key)) global[key] = value;
  }
  return selected;
}
module.exports = { list, get, apply };
