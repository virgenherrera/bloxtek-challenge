import type { HealthResponse } from '../lib/health.schema';

type HealthCardProps = {
  health: HealthResponse;
};

export function HealthCard({ health }: HealthCardProps) {
  return (
    <main>
      <section className="card">
        <div className="pill">Fullstack OK</div>
        <h1 className="title">Nest + Next monorepo</h1>
        <p className="subtitle">
          API response validated with Zod on the server component.
        </p>

        <div className="grid">
          <div>
            <div className="label">status</div>
            <div className="value" data-testid="health-status">
              {health.status}
            </div>
          </div>

          <div className="row">
            <div>
              <div className="label">app meta</div>
              <div className="value" data-testid="health-meta">
                {health.appMeta ?? 'n/a'}
              </div>
            </div>
            <div>
              <div className="label">uptime</div>
              <div className="value" data-testid="health-uptime">
                {health.uptime ?? 'n/a'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
