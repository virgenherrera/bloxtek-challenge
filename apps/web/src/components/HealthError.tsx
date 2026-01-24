type HealthErrorProps = {
  message: string;
};

export function HealthError({ message }: HealthErrorProps) {
  return (
    <main>
      <section className="card">
        <h1 className="title">Health check failed</h1>
        <p className="error" data-testid="health-error">
          {message}
        </p>
      </section>
    </main>
  );
}
