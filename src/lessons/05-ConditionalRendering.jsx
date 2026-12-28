import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

const SAMPLE_CODE = `function Dashboard({ isLoggedIn, hasBanner, status }) {
  return (
    <div>
      {/* 1. Ternary (? :) — choose between two options */}
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please sign in.</p>}

      {/* 2. Logical AND (&&) — show something OR nothing */}
      {hasBanner && <div className="banner">New lesson available!</div>}

      {/* 3. Early return / lookup — pick from multiple states */}
      {status === 'loading' && <p>Loading data...</p>}
      {status === 'success' && <p>Data loaded successfully!</p>}
      {status === 'error' && <p>Something went wrong.</p>}
    </div>
  );
}`;

export default function ConditionalRendering({ totalSteps }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [status, setStatus] = useState('loading');

  return (
    <LessonShell
      step={5}
      totalSteps={totalSteps}
      title="Conditional Rendering"
      summary="Real apps rarely look identical for every user. Because JSX is just JavaScript, you can decide what to render using regular conditions like ternary (? :), logical AND (&&), and if statements."
      analogy="Think of conditional rendering like a restaurant menu board that flips between 'Breakfast' and 'Lunch' depending on the time of day — same board, different content based on state."
      codeTitle="src/lessons/05-ConditionalRendering.jsx"
      code={SAMPLE_CODE}
      takeaway="Use (condition ? A : B) when choosing between two views, and (condition && A) when you either want to show an element or show nothing at all."
    >
      <section className="card" aria-labelledby="demo-5-heading">
        <div className="card-header">
          <h2 id="demo-5-heading" className="card-title">
            Try it: Flip conditions and watch the UI swap
          </h2>
          <span className="card-badge">? : and &amp;&amp;</span>
        </div>

        <div className="two-col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="field">
              <label>Authentication state (Ternary)</label>
              <div className="btn-row">
                <button
                  type="button"
                  className={`btn ${!isLoggedIn ? 'btn-primary' : ''}`}
                  onClick={() => setIsLoggedIn(false)}
                >
                  Guest
                </button>
                <button
                  type="button"
                  className={`btn ${isLoggedIn ? 'btn-primary' : ''}`}
                  onClick={() => setIsLoggedIn(true)}
                >
                  Signed In
                </button>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showBanner}
                onChange={(e) => setShowBanner(e.target.checked)}
              />
              <span>
                Show announcement banner (<code className="inline-code">&amp;&amp;</code>)
              </span>
            </label>

            <div className="field">
              <label htmlFor="req-status">Request status</label>
              <select
                id="req-status"
                className="select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="loading">loading</option>
                <option value="success">success</option>
                <option value="error">error</option>
              </select>
            </div>
          </div>

          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="field-hint">Rendered Result:</span>

            {showBanner && (
              <div
                style={{
                  background: 'var(--accent-soft)',
                  border: '1px solid #bae6fd',
                  color: 'var(--accent-text)',
                  padding: '0.55rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                }}
              >
                Tip: Toggle the checkbox on the left to unmount this banner!
              </div>
            )}

            <div className="profile-card">
              <strong style={{ fontSize: '0.98rem' }}>
                {isLoggedIn ? 'Welcome back, Karthick!' : 'Hello, Guest!'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {isLoggedIn
                  ? 'Your learning progress is saved and synced.'
                  : 'Sign in above to unlock the personalized view.'}
              </p>

              <div style={{ marginTop: '0.25rem' }}>
                {status === 'loading' && <span className="pill pill-info">Loading lessons…</span>}
                {status === 'success' && <span className="pill pill-success">Lessons ready!</span>}
                {status === 'error' && <span className="pill pill-danger">Failed to load lessons.</span>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </LessonShell>
  );
}
