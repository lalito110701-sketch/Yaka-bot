"use strict";
const rules=require("./game-rules");
const scope="cara"; // Conservar el identificador original.
let connected;
function api() {
  const eco=require("discord-mongoose-economy");
  if(!connected) connected=Promise.resolve(eco.connect(require("../config").mongodb));
  return {eco,ready:connected};
}
async function balance(user) { const {eco,ready}=api(); await ready; return eco.balance(user,scope); }
function enabled() { return process.env.ENABLE_ECONOMY_MUTATIONS==="true"; }
function unavailable(m) { return m.reply("Las operaciones de economía virtual están en validación y aún no están habilitadas."); }
function ensureEnabled() { if(!enabled()) throw new Error("ECONOMIA_DESACTIVADA"); }
async function model() {
  const {ready}=api(); await ready;
  const {economy}=require("discord-mongoose-economy/models/economy.js");
  for(const key of ["userID","guildID","wallet","bank","bankCapacity"]) {
    if(!economy?.schema?.path(key)) throw new Error("Esquema de economía incompatible: "+key);
  }
  return economy;
}
const filter=user=>({userID:user,guildID:scope});
async function move(user,raw,direction) {
  ensureEnabled();
  const b=await balance(user); const Model=await model();
  const deposit=direction==="deposit";
  if(!deposit && direction!=="withdraw") throw new Error("Operación inválida");
  const source=deposit?"wallet":"bank", target=deposit?"bank":"wallet";
  const available=Number(b[source]);
  const n=rules.amount(raw,available);
  if(!n) return {ok:false,reason:"amount"};
  const where={...filter(user),[source]:{$gte:n}};
  if(deposit) where.$expr={$lte:[{$add:["$bank",n]},"$bankCapacity"]};
  const result=await Model.updateOne(where,{$inc:{[source]:-n,[target]:n}});
  return {ok:result.modifiedCount===1,n};
}
async function upgrade(user,raw) {
  ensureEnabled(); const plan=rules.bankUpgrade(raw);
  if(!plan) return {ok:false,reason:"amount"};
  await balance(user); const Model=await model();
  const result=await Model.updateOne({...filter(user),wallet:{$gte:plan.cost}},{$inc:{wallet:-plan.cost,bankCapacity:plan.capacity}});
  return {ok:result.modifiedCount===1,...plan};
}
async function transfer(from,to,raw) {
  ensureEnabled(); if(!to || from===to) return {ok:false,reason:"recipient"};
  const n=rules.amount(raw); if(!n) return {ok:false,reason:"amount"};
  await balance(from); await balance(to); const Model=await model();
  const session=await Model.db.startSession();
  let result;
  try {
    await session.withTransaction(async()=>{
      result=await (async()=>{
      const debit=await Model.updateOne({...filter(from),wallet:{$gte:n}},{$inc:{wallet:-n}},{session});
      if(debit.modifiedCount!==1) return {ok:false};
      const credit=await Model.updateOne(filter(to),{$inc:{wallet:n}},{session});
      if(credit.modifiedCount!==1) throw new Error("No se pudo abonar la transferencia");
      return {ok:true,n};
      })();
    });
    return result;
  } finally {await session.endSession();}
}
const locks=new Map();
async function daily(user) {
  ensureEnabled();
  if(locks.has(user)) return {busy:true};
  locks.set(user,true);
  try { const {eco,ready}=api(); await ready; return await eco.daily(user,scope,500); }
  finally {locks.delete(user);}
}
async function leaderboard() {const {eco,ready}=api();await ready;return eco.lb(scope,10);}
async function buy(user,raw) {
  ensureEnabled();
  const key=rules.toolKey(raw), gold=["gold","oro"].includes(String(raw??"").trim().toLowerCase());
  if(!key && !gold) return {ok:false,reason:"item"};
  await balance(user); const Model=await model();
  const {player}=require("../Database/rpgschema");
  // Usar una sola conexión y una sola transacción en la misma base lógica.
  if(Model.db.name!==player.db.name || !Model.db.name) throw new Error("Bases de economía y RPG incompatibles");
  const inventory=Model.db.collection(player.collection.name);
  const session=await Model.db.startSession();
  let result;
  try {
    await session.withTransaction(async()=>{
      result=await (async()=>{
      if(!await inventory.findOne({id:user},{session})) return {ok:false,reason:"inventory"};
      if(gold) {
        const debit=await inventory.updateOne({id:user,"inventory.goldenApple":{$gte:1}},{$inc:{"inventory.goldenApple":-1}},{session});
        if(debit.modifiedCount!==1) return {ok:false,reason:"apple"};
        const credit=await Model.updateOne(filter(user),{$inc:{wallet:100000}},{session});
        if(credit.modifiedCount!==1) throw new Error("No se pudo abonar el oro");
        return {ok:true,gold:true};
      }
      const item=rules.tools[key];
      const debit=await Model.updateOne({...filter(user),wallet:{$gte:item.price}},{$inc:{wallet:-item.price}},{session});
      if(debit.modifiedCount!==1) return {ok:false,reason:"funds"};
      const credit=await inventory.updateOne({id:user},{$inc:{["inventory."+key]:1}},{session});
      if(credit.modifiedCount!==1) throw new Error("No se pudo entregar el artículo");
      return {ok:true,item};
      })();
    });
    return result;
  } finally {await session.endSession();}
}
async function gameChange(user,delta,minimum=0) {
  ensureEnabled();
  if(!Number.isSafeInteger(delta) || !Number.isSafeInteger(minimum) || minimum<0 || Math.abs(delta)>2000000000) throw new Error("Cambio inválido");
  await balance(user); const Model=await model();
  const threshold=Math.max(minimum,-delta);
  const result=await Model.updateOne({...filter(user),wallet:{$gte:threshold}},{$inc:{wallet:delta}});
  return result.modifiedCount===1;
}
module.exports={balance,move,upgrade,transfer,daily,leaderboard,buy,enabled,unavailable,gameChange};
