import { redirect } from 'next/navigation';

import { HealthView } from '../../components/HealthView';
import { LogoutButton } from '../../components/LogoutButton';
import { getServerAuthUser } from '../../services/auth.server';

export default async function DashboardPage() {
  const user = await getServerAuthUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p className="dashboard-meta">
            Signed in as {user.name} ({user.email})
          </p>
        </div>
        <div className="dashboard-actions">
          <LogoutButton />
        </div>
      </header>
      <HealthView />
    </div>
  );
}
