/* Run ONLY against the local Firestore emulator, never production. */
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {initializeTestEnvironment,assertSucceeds,assertFails}=require("@firebase/rules-unit-testing");
const {doc,setDoc,getDoc,getDocs,collection,serverTimestamp,updateDoc,deleteDoc}=require("firebase/firestore");
const seed=require("../src/firebase/demoCatalog.json");
async function main(){
 if(!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run using firebase emulators:exec (local emulator required).");
 const projectId="demo-banoqabil-portfolio";
 const env=await initializeTestEnvironment({projectId,firestore:{rules:fs.readFileSync("firestore.rules","utf8")}});
 try {
   await env.clearFirestore();
   await env.withSecurityRulesDisabled(async c=>{
     const db=c.firestore();
     for(const [collectionName,items] of Object.entries(seed))for(const [id,data] of Object.entries(items))await setDoc(doc(db,collectionName,id),data);
     await setDoc(doc(db,"courses","inactive-test"),{name:"Inactive",active:false});
   });
   const guest=env.unauthenticatedContext().firestore(), a=env.authenticatedContext("demo-a").firestore(), b=env.authenticatedContext("demo-b").firestore();
   const profile=(uid="demo-a",extra={})=>({uid,fullName:"Demo Alias",courseId:"ai-demo",roleId:"students",roleName:"students",status:"pending",createdAt:serverTimestamp(),...extra});
   const safe=await assertSucceeds(getDocs(collection(guest,"courses"))); assert.equal(safe.size,7);
   assert.equal((await assertSucceeds(getDocs(collection(guest,"campuses")))).size,3);
   await assertFails(setDoc(doc(guest,"courses","guest-write"),{name:"Unauthorized"}));
   await assertFails(setDoc(doc(a,"courses","user-write"),{name:"Unauthorized"}));
   await assertFails(setDoc(doc(a,"campuses","user-write"),{name:"Unauthorized"}));
   await assertFails(getDoc(doc(guest,"users","demo-a")));
   await assertFails(setDoc(doc(guest,"users","demo-a"),profile()));
   await assertFails(setDoc(doc(a,"users","demo-b"),profile("demo-b")));
   await assertFails(setDoc(doc(a,"users","demo-a"),profile("demo-a",{status:"success"})));
   await assertFails(setDoc(doc(a,"users","demo-a"),profile("demo-a",{roleName:"admin"})));
   await assertFails(setDoc(doc(a,"users","demo-a"),profile("demo-a",{phone:"not allowed"})));
   await assertFails(setDoc(doc(a,"users","demo-a"),profile("demo-a",{courseId:"unknown"})));
   await assertFails(setDoc(doc(a,"users","demo-a"),profile("demo-a",{courseId:"inactive-test"})));
   await assertSucceeds(setDoc(doc(a,"users","demo-a"),profile()));
   assert.equal((await assertSucceeds(getDoc(doc(a,"users","demo-a")))).data().status,"pending");
   await assertFails(getDoc(doc(b,"users","demo-a")));
   await assertFails(getDocs(collection(a,"users")));
   await assertFails(updateDoc(doc(a,"users","demo-a"),{status:"success"}));
   await assertFails(deleteDoc(doc(a,"users","demo-a")));
   await assertFails(setDoc(doc(a,"roles","admin"),{name:"admin"}));
   await env.withSecurityRulesDisabled(async c=>updateDoc(doc(c.firestore(),"users","demo-a"),{status:"success"}));
   assert.equal((await assertSucceeds(getDoc(doc(a,"users","demo-a")))).data().status,"success");
   console.log("Firestore demo security checks passed.");
 } finally { await env.cleanup(); }
}
main().catch(e=>{console.error(e);process.exitCode=1});
