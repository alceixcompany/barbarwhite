import { NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, ADMIN_SESSION_DURATION_SECONDS, createAdminSessionToken } from '@/lib/adminSession';
export async function POST(request: Request) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!apiKey || !projectId || !secret) return NextResponse.json({ message: 'Yönetici oturumu yapılandırılmamış.' }, { status: 503 });
  let idToken: unknown;
  try { ({ idToken } = await request.json()); } catch { return NextResponse.json({ message: 'Geçersiz giriş isteği.' }, { status: 400 }); }
  if (typeof idToken !== 'string' || !idToken || idToken.length > 10000) return NextResponse.json({ message: 'Geçerli Firebase oturumu gerekli.' }, { status: 401 });
  try {
    const identity = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken }), cache: 'no-store', signal: AbortSignal.timeout(10000) });
    const data = await identity.json() as { users?: Array<{ localId: string; email: string }> };
    const user = data.users?.[0];
    if (!identity.ok || !user?.localId || !user.email) return NextResponse.json({ message: 'Oturum doğrulanamadı. Yeniden giriş yapın.' }, { status: 401 });
    const membership = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/admins/${encodeURIComponent(user.localId)}`, { headers: { Authorization: `Bearer ${idToken}` }, cache: 'no-store', signal: AbortSignal.timeout(10000) });
    const admin = await membership.json() as { fields?: { isAdmin?: { booleanValue: boolean }; displayName?: { stringValue: string } } };
    if (!membership.ok || admin.fields?.isAdmin?.booleanValue !== true) return NextResponse.json({ message: 'Bu hesabın yönetici yetkisi bulunmuyor.' }, { status: 403 });
    const response = NextResponse.json({ user: { uid: user.localId, email: user.email, displayName: admin.fields.displayName?.stringValue || 'Light Barbershop Yönetici', isStaticAdmin: false, isDatabaseAdmin: true } });
    response.cookies.set(ADMIN_SESSION_COOKIE, await createAdminSessionToken(user.localId, secret), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: ADMIN_SESSION_DURATION_SECONDS });
    return response;
  } catch { return NextResponse.json({ message: 'Firebase bağlantısı kurulamadı. Lütfen yeniden deneyin.' }, { status: 503 }); }
}
