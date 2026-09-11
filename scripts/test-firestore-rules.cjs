const fs=require('fs');const path=require('node:path');const root=path.resolve(__dirname,'..');const assert=require('node:assert/strict');
const { initializeTestEnvironment, assertSucceeds, assertFails }=require('@firebase/rules-unit-testing');
const {doc,getDoc,setDoc,updateDoc,deleteDoc,getDocs,collection,query,where,writeBatch,setLogLevel}=require('firebase/firestore');
setLogLevel('silent');
(async()=>{
const env=await initializeTestEnvironment({projectId:'demo-light-barbershop',firestore:{host:'127.0.0.1',port:8085,rules:fs.readFileSync(path.join(root,'firestore.rules'),'utf8')}});
try{
await env.clearFirestore();
const guest=env.unauthenticatedContext().firestore();const outsider=env.authenticatedContext('ordinary-user',{email:'visitor@example.com'}).firestore();const admin=env.authenticatedContext('light_4129b167-7437-48d7-945e-35718b93651e',{email:'admin@lightbarbershop.com'}).firestore();
const wrongUid=env.authenticatedContext('wrong-uid',{email:'admin@lightbarbershop.com'}).firestore();
const wrongEmail=env.authenticatedContext('light_4129b167-7437-48d7-945e-35718b93651e',{email:'visitor@example.com'}).firestore();
await assertFails(setDoc(doc(wrongUid,'admins','wrong-uid'),{email:'admin@lightbarbershop.com',isAdmin:true}));
await assertFails(setDoc(doc(wrongEmail,'admins','light_4129b167-7437-48d7-945e-35718b93651e'),{email:'visitor@example.com',isAdmin:true}));
await assertFails(setDoc(doc(outsider,'admins','ordinary-user'),{email:'visitor@example.com',isAdmin:true}));
await assertSucceeds(setDoc(doc(admin,'admins','light_4129b167-7437-48d7-945e-35718b93651e'),{email:'admin@lightbarbershop.com',isAdmin:true}));
const starter=JSON.parse(fs.readFileSync(path.join(root,'src/data/starter-content.json'),'utf8'));
const batch=writeBatch(admin);for(const [name,records] of Object.entries(starter))for(const {id,...record}of records)batch.set(doc(admin,name,id),record);await assertSucceeds(batch.commit());
let checks=5;
for(const name of ['haberler','gallery_items','gallery_categories']){
 const result=await assertSucceeds(getDocs(query(collection(guest,name),where('isActive','==',true))));assert.equal(result.size,starter[name].length);
 await assertFails(getDocs(collection(guest,name)));
 await assertFails(setDoc(doc(outsider,name,'untrusted'),{isActive:true}));checks+=3;
}
const id=starter.haberler[0].id;
await assertSucceeds(updateDoc(doc(admin,'haberler',id),{isActive:false,title:'Edited draft'}));
await assertFails(getDoc(doc(guest,'haberler',id)));
assert.equal((await getDocs(query(collection(guest,'haberler'),where('isActive','==',true)))).size,3);
await assertSucceeds(getDoc(doc(admin,'haberler',id)));
await assertSucceeds(updateDoc(doc(admin,'haberler',id),{isActive:true}));
await assertSucceeds(getDoc(doc(guest,'haberler',id)));
await assertSucceeds(deleteDoc(doc(admin,'haberler',id)));checks+=7;
const message={name:'Test visitor',email:'visitor@example.com',subject:'Appointment question',message:'Could I ask about availability?',isRead:false,isArchived:false,status:'new',tags:[]};
await assertSucceeds(setDoc(doc(guest,'contact_messages','test-message'),message));
await assertFails(setDoc(doc(guest,'contact_messages','forged-message'),{...message,isRead:true,status:'read'}));
await assertFails(getDoc(doc(guest,'contact_messages','test-message')));
await assertSucceeds(getDoc(doc(admin,'contact_messages','test-message')));checks+=4;
console.log('PASS:',checks,'Firestore rule and content lifecycle checks. Bootstrap restrictions, public filters, draft privacy, admin CRUD, visitor messages verified.');
}finally{await env.cleanup();}
})().catch(e=>{console.error(e);process.exit(1)});
