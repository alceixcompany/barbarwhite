import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, getFirestore, runTransaction, setDoc, terminate } from 'firebase/firestore';
const envText = readFileSync(new URL('../.env.local', import.meta.url), 'utf8');
const local = Object.fromEntries(envText.split(/\r?\n/).flatMap(line => { const match = line.match(/^([^#=]+)=(.*)$/); return match ? [[match[1].trim(), match[2].trim().replace(/^['"]|['"]$/g, '')]] : []; }));
const env = key => process.env[key] || local[key];
const starter = JSON.parse(readFileSync(new URL('../src/data/starter-content.json', import.meta.url), 'utf8'));
const project = env('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
if (project !== 'whitebarbar-3b688') throw new Error('Import stopped: expected whitebarbar-3b688 project.');
if (!env('ADMIN_PASSWORD')) throw new Error('Set ADMIN_PASSWORD in .env.local or the local environment for an existing Firebase admin, or use the import button in /admin. Never commit a password.');
const app = initializeApp({ apiKey: env('NEXT_PUBLIC_FIREBASE_API_KEY'), authDomain: env('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN'), projectId: project });
const auth = getAuth(app); const db = getFirestore(app);
try {
  const { user } = await signInWithEmailAndPassword(auth, env('ADMIN_EMAIL'), env('ADMIN_PASSWORD'));
  const adminRef = doc(db, 'admins', user.uid); let admin = await getDoc(adminRef);
  if (!admin.exists() && user.uid === env('NEXT_PUBLIC_FIREBASE_BOOTSTRAP_ADMIN_UID') && user.email === env('NEXT_PUBLIC_FIREBASE_BOOTSTRAP_ADMIN_EMAIL')) { await setDoc(adminRef, { email: user.email, isAdmin: true, displayName: 'Light Barbershop Yönetici', createdAt: new Date().toISOString() }); admin = await getDoc(adminRef); }
  if (!admin.exists() || admin.data().isAdmin !== true) throw new Error('This account is not an administrator.');
  const entries = Object.entries(starter).flatMap(([collection, records]) => records.map(({ id, ...data }) => ({ ref: doc(db, collection, id), data })));
  const added = await runTransaction(db, async transaction => { const snapshots = await Promise.all(entries.map(entry => transaction.get(entry.ref))); let count = 0; entries.forEach((entry, index) => { if (!snapshots[index].exists()) { transaction.set(entry.ref, entry.data); count++; } }); return count; });
  console.log(`Light content imported: ${added} new records; ${entries.length - added} existing records preserved.`);
} finally { await signOut(auth); await terminate(db); }
