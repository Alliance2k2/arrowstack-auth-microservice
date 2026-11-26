import { StrictMode, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { api, ApiError, clearToken } from './api';
import './style.css';

type User = { id: string; name: string; email: string; role: 'USER' | 'ADMIN' };
type Page = 'login' | 'register' | 'dashboard' | 'profile' | 'admin';
function App() {
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState<Page>('login');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [adminPage, setAdminPage] = useState(1);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let active = true;
    const expired = () => {
      setUser(null);
      setUsers([]);
      setPage('login');
      setNotice('');
      setError('Your session expired. Please sign in again.');
    };
    window.addEventListener('arrowstack:session-expired', expired);
    api<{ user: User }>('/users/me')
      .then((data) => {
        if (active) {
          setUser(data.user);
          setPage('dashboard');
        }
      })
      .catch((error: unknown) => {
        if (active && (!(error instanceof ApiError) || error.status !== 401))
          setError(
            error instanceof Error
              ? error.message
              : 'Unable to restore your session.',
          );
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
      window.removeEventListener('arrowstack:session-expired', expired);
    };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email'));
    const password = String(form.get('password'));
    try {
      if (page === 'register') {
        await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            email,
            password,
            name: String(form.get('name')),
          }),
        });
        setPage('login');
        setNotice('Account created. Sign in to continue.');
      } else {
        const data = await api<{ user: User }>('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        setUser(data.user);
        setPage('dashboard');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to complete request');
    } finally {
      setBusy(false);
    }
  }
  async function showProfile() {
    setBusy(true);
    setError('');
    try {
      const data = await api<{ user: User }>('/users/me');
      setUser(data.user);
      setPage('profile');
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Unable to load your profile',
      );
    } finally {
      setBusy(false);
    }
  }
  async function signOut() {
    setBusy(true);
    setError('');
    try {
      await api('/auth/logout', { method: 'POST' });
      clearToken();
      setUser(null);
      setUsers([]);
      setPage('login');
    } catch {
      setError(
        'Logout failed. Please retry so your server session is revoked.',
      );
    } finally {
      setBusy(false);
    }
  }
  async function showAdmin(nextPage = 1) {
    setBusy(true);
    setError('');
    try {
      const data = await api<{ users: User[]; total: number }>(
        '/admin/users?page=' + nextPage,
      );
      setUsers(data.users);
      setTotal(data.total);
      setAdminPage(nextPage);
      setPage('admin');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load users');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={`shell ${user ? 'signed-in' : 'signed-out'}`}>
      <header>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setPage(user ? 'dashboard' : 'login');
          }}
          className="brand"
        >
          <span className="brand-mark" aria-hidden="true">
            A<span>.</span>
          </span>
          <span>
            arrowstack<span className="brand-product">IDENTITY</span>
          </span>
        </a>
        <span className="header-context">Your account, in one place</span>
        <span className="badge">PROJECT 01</span>
      </header>
      <main>
        <aside>
          <p className="eyebrow">YOUR IDENTITY. YOUR SPACE.</p>
          <h1>
            A secure start. <br />A clear identity.
          </h1>
          <p>
            One place for your account, profile and access. Stay in control of
            your next step.
          </p>
          <div className="principles">
            <div>
              <span className="principle-icon" aria-hidden="true">
                &#10003;
              </span>
              <span>
                <strong>Your account</strong>
                <small>A personal space, just for you.</small>
              </span>
            </div>
            <div>
              <span className="principle-icon" aria-hidden="true">
                &#9671;
              </span>
              <span>
                <strong>The right access</strong>
                <small>Permissions follow your role.</small>
              </span>
            </div>
            <div>
              <span className="principle-icon" aria-hidden="true">
                &#8635;
              </span>
              <span>
                <strong>A session you control</strong>
                <small>Sign out when you are finished.</small>
              </span>
            </div>
          </div>
        </aside>
        <section className="panel" aria-busy={busy}>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="notice">
              {notice}
            </p>
          )}
          {busy && <p role="status">Working...</p>}
          {!user ? (
            <>
              <div className="auth-icon" aria-hidden="true">
                &#9671;
              </div>
              <h2>
                {page === 'register' ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className="muted">
                {page === 'register'
                  ? 'New accounts receive the User role.'
                  : 'Sign in with your email and password.'}
              </p>
              <form onSubmit={submit} key={page}>
                {page === 'register' && (
                  <label>
                    Full name
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={80}
                    />
                  </label>
                )}
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                  />
                </label>
                <label>
                  Password
                  <input
                    name="password"
                    type="password"
                    autoComplete={
                      page === 'register' ? 'new-password' : 'current-password'
                    }
                    minLength={page === 'register' ? 12 : 1}
                    maxLength={128}
                    required
                  />
                </label>
                {page === 'register' && (
                  <small>
                    Use at least 12 characters. Never reuse an important
                    password for a demo.
                  </small>
                )}
                <button disabled={busy} type="submit">
                  {page === 'register' ? 'Create account' : 'Sign in'}
                </button>
              </form>
              <button
                className="link"
                disabled={busy}
                onClick={() => {
                  setPage(page === 'register' ? 'login' : 'register');
                  setError('');
                  setNotice('');
                }}
              >
                {page === 'register'
                  ? 'Already registered? Sign in'
                  : 'New here? Create an account'}
              </button>
            </>
          ) : (
            <>
              <nav aria-label="Account">
                <button
                  aria-current={page === 'dashboard' ? 'page' : undefined}
                  disabled={busy}
                  onClick={() => setPage('dashboard')}
                >
                  Overview
                </button>
                <button
                  aria-current={page === 'profile' ? 'page' : undefined}
                  disabled={busy}
                  onClick={() => void showProfile()}
                >
                  Profile
                </button>
                {user.role === 'ADMIN' && (
                  <button
                    aria-current={page === 'admin' ? 'page' : undefined}
                    disabled={busy}
                    onClick={() => void showAdmin()}
                  >
                    Administration
                  </button>
                )}
                <button disabled={busy} onClick={() => void signOut()}>
                  Sign out
                </button>
              </nav>
              <div className="account-banner">
                <div className="avatar" aria-hidden="true">
                  {user.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()}
                </div>
                <div>
                  <p className="eyebrow">
                    {page === 'profile'
                      ? 'PERSONAL DETAILS'
                      : page === 'admin'
                        ? 'ACCOUNT DIRECTORY'
                        : 'ACCOUNT OVERVIEW'}
                  </p>
                  <h2>
                    {page === 'admin'
                      ? 'Administration'
                      : page === 'profile'
                        ? 'Your profile'
                        : `Welcome, ${user.name}`}
                  </h2>
                  <p className="muted role-line">
                    Signed in as <strong>{user.role}</strong>
                  </p>
                </div>
              </div>
              {page === 'admin' ? (
                <>
                  <div className="table">
                    <table>
                      <caption>Registered accounts</caption>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((item) => (
                          <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="pagination">
                    <button
                      disabled={busy || adminPage === 1}
                      onClick={() => void showAdmin(adminPage - 1)}
                    >
                      Previous
                    </button>
                    <span>
                      Page {adminPage} | {total} accounts
                    </span>
                    <button
                      disabled={busy || adminPage * 20 >= total}
                      onClick={() => void showAdmin(adminPage + 1)}
                    >
                      Next
                    </button>
                  </div>
                </>
              ) : page === 'dashboard' ? (
                <div className="overview">
                  <p className="overview-intro">
                    Everything you need to know about your account, at a glance.
                  </p>
                  <dl className="account-summary">
                    <div className="summary-role">
                      <span className="summary-icon" aria-hidden="true">
                        &#9671;
                      </span>
                      <dt>Account role</dt>
                      <dd>
                        {user.role === 'ADMIN' ? 'Administrator' : 'User'}
                      </dd>
                    </div>
                    <div className="summary-access">
                      <span className="summary-icon" aria-hidden="true">
                        &#8599;
                      </span>
                      <dt>Access</dt>
                      <dd>
                        {user.role === 'ADMIN'
                          ? 'Profile and account administration'
                          : 'Your personal profile'}
                      </dd>
                    </div>
                    <div className="summary-session">
                      <span className="summary-icon" aria-hidden="true">
                        &#10003;
                      </span>
                      <dt>Session</dt>
                      <dd>Signed in</dd>
                    </div>
                  </dl>
                  <div className="profile-callout">
                    <div>
                      <h3>Make yourself at home.</h3>
                      <p>
                        Find your name, email and account details in your
                        profile.
                      </p>
                    </div>
                    <button disabled={busy} onClick={() => void showProfile()}>
                      View your profile
                    </button>
                  </div>
                </div>
              ) : (
                <div className="profile-details">
                  <div className="details-heading">
                    <h3>Personal information</h3>
                    <span>ACCOUNT DETAILS</span>
                  </div>
                  <dl>
                    <div>
                      <dt>Name</dt>
                      <dd>{user.name}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd>{user.email}</dd>
                    </div>
                    <div>
                      <dt>Account ID</dt>
                      <dd className="account-id">{user.id}</dd>
                    </div>
                  </dl>
                </div>
              )}
              <p className="session-note">
                <span aria-hidden="true">&#9671;</span> Sign out when using a
                shared device.
              </p>
            </>
          )}
        </section>
      </main>
      <footer>
        <span>
          arrowstack <span className="footer-divider">/</span> Identity
        </span>
        <span>A secure start. A clear identity.</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
