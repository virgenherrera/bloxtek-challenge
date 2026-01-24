'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { AuthMode, useAuthForm } from '../hooks/useAuthForm';

type AuthFormProps = {
  mode: AuthMode;
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { pending, error, fieldErrors, submit } = useAuthForm(mode);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void (async () => {
      const result = await submit({ email, password, name });

      if (result.ok) {
        router.push('/dashboard');
      }
    })();
  };

  return (
    <div className="auth-shell">
      <h1>{mode === 'login' ? 'Login' : 'Register'}</h1>
      <p className="auth-subtitle">
        {mode === 'login'
          ? 'Welcome back. Please sign in.'
          : 'Create your account to access the dashboard.'}
      </p>
      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === 'register' && (
          <label>
            Name
            <input
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jane Doe"
              disabled={pending}
            />
            {fieldErrors.name && (
              <span className="auth-error">{fieldErrors.name}</span>
            )}
          </label>
        )}
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            disabled={pending}
          />
          {fieldErrors.email && (
            <span className="auth-error">{fieldErrors.email}</span>
          )}
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Strong password"
            disabled={pending}
          />
          {fieldErrors.password && (
            <span className="auth-error">{fieldErrors.password}</span>
          )}
        </label>
        {error && <div className="auth-error">{error}</div>}
        <button type="submit" disabled={pending}>
          {pending ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
    </div>
  );
}
