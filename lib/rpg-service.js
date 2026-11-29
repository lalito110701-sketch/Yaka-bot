"use strict";
const rules=require("./game-rules");
function model(){return require("../Database/rpgschema").player;}
async function register(user) {
  const defaults=Object.fromEntries(rules.inventoryFields.map(k=>[k,0]));
  const result=await model().updateOne({id:user},{$setOnInsert:{id:user,inventory:defaults}},{upsert:true});
  return result.upsertedCount===1;
}
async function inventory(user){return (await model().findOne({id:user}))?.inventory;}
async function mine(user,raw) {
  const key=rules.toolKey(raw); if(!key) return {ok:false,reason:"tool"};
  const reward=rules.loot(key);
  const result=await model().updateOne({id:user,["inventory."+key]:{$gte:1}},{$inc:rules.miningUpdate(key,reward)});
  return {ok:result.modifiedCount===1,key,reward};
}
module.exports={register,inventory,mine};
