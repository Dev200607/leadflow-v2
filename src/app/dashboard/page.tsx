import { createClient } from '@/lib/supabase/server';
import { DashboardClient } from './dashboard-client';
import { redirect } from 'next/navigation';

export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    redirect('/login');
  }

  return <DashboardClient />;
}