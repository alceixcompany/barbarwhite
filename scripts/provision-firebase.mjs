// Explicit, local provisioning. Requires a Google account authorized for this project.
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { randomBytes, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const projectId = 'whitebarbar-3b688';
const email = 'admin@lightbarbershop.com';
const credentialsPath = resolve(root, '.firebase-admin-credentials.local.json');
const localEnv = Object.fromEntries(readFileSync(resolve(root, '.env.local'), 'utf8').split(/\r?\n/).flatMap(line => {
  const match = line.match(/^([^#=]+)=(.*)$/);
  return match ? [[match[1].trim(), match[2].trim().replace(/^['"]|['"]$/g, '')]] : [];
}));
if ((process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || localEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID) !== projectId) {
  throw new Error('Refusing to provision a different Firebase project.');
}
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || localEnv.NEXT_PUBLIC_FIREBASE_API_KEY;
const cliPath = realpathSync(execFileSync('which', ['firebase'], { encoding: 'utf8' }).trim());
const cliAuth = createRequire(import.meta.url)(resolve(dirname(cliPath), '../auth.js'));
const account = cliAuth.getProjectDefaultAccount(root);
if (!account) throw new Error('Run firebase login with an authorized Google account first.');
const token = await cliAuth.getAccessToken(account.tokens.refresh_token, ['https://www.googleapis.com/auth/cloud-platform']);
const app = initializeApp({ projectId, credential: { getAccessToken: async () => ({ access_token: token.access_token, expires_in: 3600 }) } });
const auth = getAuth(app);
const base = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
const headers = { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' };
async function request(url, options = {}, allowMissing = false) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
  const body = await response.json();
  if (allowMissing && response.status === 404) return null;
  if (!response.ok) throw new Error(`Firebase ${response.status}: ${body.error?.message || 'Request failed'}`);
  return body;
}
function encode(value) {
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  if (value === null) return { nullValue: null };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([key, item]) => [key, encode(item)])) } };
}
try {
  // Check both services before creating any account or credential file.
  const access = await Promise.allSettled([
    request(`${base}/haberler?pageSize=1`, { headers }), auth.listUsers(1),
  ]);
  const failures = access.flatMap((result, index) => result.status === 'rejected' ? [`${index === 0 ? 'Firestore' : 'Authentication'}: ${result.reason.message}`] : []);
  if (failures.length) throw new Error(`Project access unavailable. ${failures.join('; ')}. Sign in with the project owner using firebase login --reauth.`);
  if (process.argv.includes('--check')) {
    console.log('Authorized project access verified. No data or accounts changed.');
  } else {
    const starter = JSON.parse(readFileSync(resolve(root, 'src/data/starter-content.json'), 'utf8'));
    let credentials;
    if (existsSync(credentialsPath)) {
      credentials = JSON.parse(readFileSync(credentialsPath, 'utf8'));
      if (credentials.projectId !== projectId || credentials.email !== email || !credentials.uid || !credentials.password) throw new Error('Saved credentials do not match this provisioning task.');
    } else {
      const existing = await auth.getUserByEmail(email).catch(error => {
        if (error.code === 'auth/user-not-found') return null;
        throw error;
      });
      if (existing) throw new Error('This email already exists. Its password and permissions were not changed.');
      credentials = { projectId, uid: `light_${randomUUID()}`, email, password: `LightBarbershop!${randomBytes(18).toString('base64url')}9a` };
      writeFileSync(credentialsPath, `${JSON.stringify(credentials, null, 2)}\n`, { mode: 0o600, flag: 'wx' });
    }
    let user = await auth.getUser(credentials.uid).catch(error => {
      if (error.code === 'auth/user-not-found') return null;
      throw error;
    });
    if (!user) user = await auth.createUser({ uid: credentials.uid, email, password: credentials.password, displayName: 'Light Barbershop Admin', emailVerified: false });
    if (user.email !== email || user.disabled) throw new Error('Provisioned user does not match the expected active account.');
    const entries = Object.entries(starter).flatMap(([collection, records]) => records.map(({ id, ...data }) => ({ path: `${collection}/${id}`, data })));
    entries.push({ path: `admins/${user.uid}`, data: { email, displayName: 'Light Barbershop Admin', isAdmin: true, createdAt: new Date().toISOString() } });
    const snapshots = await Promise.all(entries.map(entry => request(`${base}/${entry.path}`, { headers }, true)));
    const role = snapshots.at(-1);
    if (role && role.fields?.isAdmin?.booleanValue !== true) throw new Error('Existing role is not an admin. No role or content was overwritten.');
    const writes = entries.flatMap((entry, index) => snapshots[index] ? [] : [{
      update: { name: `projects/${projectId}/databases/(default)/documents/${entry.path}`, fields: encode(entry.data).mapValue.fields },
      currentDocument: { exists: false },
    }]);
    if (writes.length) await request(`${base}:commit`, { method: 'POST', headers, body: JSON.stringify({ writes }) });
    const signedIn = await request(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: credentials.password, returnSecureToken: true }),
    });
    if (signedIn.localId !== user.uid) throw new Error('Sign-in returned an unexpected user.');
    const verifiedRole = await request(`${base}/admins/${user.uid}`, { headers: { Authorization: `Bearer ${signedIn.idToken}` } });
    if (verifiedRole.fields?.isAdmin?.booleanValue !== true) throw new Error('Administrator access verification failed.');
    for (const [collection, records] of Object.entries(starter)) {
      const rows = await request(`${base}:runQuery?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: collection }], where: { fieldFilter: { field: { fieldPath: 'isActive' }, op: 'EQUAL', value: { booleanValue: true } } } } }) });
      const ids = new Set(rows.flatMap(row => row.document ? [row.document.name.split('/').at(-1)] : []));
      const visible = records.filter(record => ids.has(record.id)).length;
      console.log(`${collection}: ${visible}/${records.length} starter records publicly visible; existing records preserved.`);
    }
    console.log(`Provisioning verified. ${writes.length} missing documents created. Admin email: ${email}`);
    console.log(`Credentials saved locally (owner-only permissions): ${credentialsPath}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await deleteApp(app);
}
