import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

/**
 * Child component: receives read-only `props` from its parent.
 * It does NOT change these values itself — it just displays them!
 */
function ProfileCard({ name, role, level, available }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || '?';

  return (
    <div className="profile-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div className="profile-avatar" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
            {name || 'Unnamed Learner'}
          </h3>
          <p style={{ margin: '0.1rem 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {role || 'Role not set'}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.25rem' }}>
        <span className="pill pill-info">{level}</span>
        <span className={`pill ${available ? 'pill-success' : 'pill-warning'}`}>
          {available ? 'Open to pair program' : 'Busy learning'}
        </span>
      </div>
    </div>
  );
}

const SAMPLE_CODE = `// Child component receives "props" (like function parameters)
function ProfileCard({ name, role, level, available }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{role} — {level}</p>
      <span>{available ? 'Available' : 'Busy'}</span>
    </div>
  );
}

// Parent component passes data DOWN via attributes
function TeamSection() {
  return (
    <ProfileCard
      name="Priya Sharma"
      role="Frontend Developer"
      level="Intermediate"
      available={true}
    />
  );
}`;

export default function PropsDemo({ totalSteps }) {
  const [name, setName] = useState('Priya Sharma');
  const [role, setRole] = useState('Frontend Developer');
  const [level, setLevel] = useState('Beginner');
  const [available, setAvailable] = useState(true);

  return (
    <LessonShell
      step={2}
      totalSteps={totalSteps}
      title="Props (Passing Data)"
      summary="Props (short for 'properties') let a parent component pass information down into a child component — just like passing arguments to a regular JavaScript function."
      analogy="Think of props like a coffee order written on a cup. The customer (Parent) writes 'Latte, Oat Milk, Hot' on the cup and hands it to the barista (Child). The barista reads the props and makes the drink — without changing the order!"
      codeTitle="src/lessons/02-PropsDemo.jsx"
      code={SAMPLE_CODE}
      takeaway="Data in React flows one way: from parent down to child via props. Props are read-only — a child should never mutate the props it receives."
    >
      <section className="card" aria-labelledby="demo-2-heading">
        <div className="card-header">
          <h2 id="demo-2-heading" className="card-title">
            Try it: Edit the parent&apos;s data and watch the child update
          </h2>
          <span className="card-badge">One-way data flow</span>
        </div>

        <div className="two-col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="field">
              <label htmlFor="prop-name">name prop</label>
              <input
                id="prop-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="prop-role">role prop</label>
              <input
                id="prop-role"
                type="text"
                className="input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="prop-level">level prop</label>
              <select
                id="prop-level"
                className="select"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
              />
              <span>
                <code className="inline-code">available={'{'}true{'}'}</code>
              </span>
            </label>
          </div>

          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="field-hint">
              &lt;ProfileCard /&gt; rendered from your props:
            </span>
            <ProfileCard name={name} role={role} level={level} available={available} />
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.6rem 0.75rem',
                color: 'var(--text-secondary)',
                overflowX: 'auto',
              }}
            >
              {`<ProfileCard name="${name}" role="${role}" level="${level}" available={${available}} />`}
            </div>
          </div>
        </div>
      </section>
    </LessonShell>
  );
}
