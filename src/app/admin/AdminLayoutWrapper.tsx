'use client';
import AdminAuth from '@/components/AdminAuth';
import AdminLayoutContent from '@/components/AdminLayoutContent';
export default function AdminLayoutWrapper({ children }: { children: React.ReactNode }) {
  return <AdminAuth><AdminLayoutContent>{children}</AdminLayoutContent></AdminAuth>;
}
