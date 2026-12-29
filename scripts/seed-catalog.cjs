/* Owner-only deterministic catalog creation. Uses authorized Application Default
 * Credentials; never use browser credentials, and never point at a shared project. */
const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const catalog = require("../src/firebase/demoCatalog.json");
const projectId = process.argv[2];
if (!projectId || projectId === "banoqabil-dashboard" || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)) {
  throw new Error("Supply your NEW owned demo Firebase project ID (not the old shared project).");
}
initializeApp({credential:applicationDefault(),projectId});
async function main() {
  const db=getFirestore(), refs=Object.entries(catalog).flatMap(([kind,entries])=>Object.entries(entries).map(([id,data])=>({ref:db.collection(kind).doc(id),data})));
  const docs=await db.getAll(...refs.map(x=>x.ref));
  const batch=db.batch();
  let count=0;
  docs.forEach((snap,i)=>{if(!snap.exists){batch.create(refs[i].ref,refs[i].data);count++;}});
  if(count) await batch.commit();
  console.log(`Created ${count} fictional catalog documents; left existing records untouched in ${projectId}.`);
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
