import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

// A small reusable child component.
// In React, component names always start with a Capital letter.
function WelcomeBanner({ name, badgeText, tone }) {
  return (
    <div className="profile-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>
          Hello, {name || 'Friend'}!
        </span>
        <span className={`pill pill-${tone}`}>{badgeText}</span>
      </div>
      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        This card is built from a reusable React component written in JSX.
        Notice how <code className="inline-code">{'{name}'}</code> drops a JavaScript
        value straight into the markup!
      </p>
    </div>
  );
}

const SAMPLE_CODE = `// 1. A React component is just a JavaScript function that returns JSX.
function WelcomeBanner({ name, badgeText }) {
  return (
    <div className="card">
      <h2>Hello, {name}!</h2>
      <span className="pill">{badgeText}</span>
    </div>
  );
}

// 2. You can reuse it as many times as you like — just like HTML tags.
export default function App() {
  return (
    <main>
      <WelcomeBanner name="Aarav" badgeText="Beginner" />
      <WelcomeBanner name="Maya" badgeText="Exploring JSX" />
    </main>
  );
}`;

export default function ComponentsAndJsx({ totalSteps }) {
  const [name, setName] = useState('Aarav');
  const [badgeText, setBadgeText] = useState('First Component');
  const [tone, setTone] = useState('info');

  return (
    <LessonShell
      step={1}
      totalSteps={totalSteps}
      title="Components & JSX"
      summary="React apps are built by snapping together small, reusable functions called components. Each component returns JSX — a syntax that looks like HTML but lives inside JavaScript."
      analogy="Think of components like LEGO bricks. Instead of molding a whole house from one giant piece of plastic, you build small bricks (Header, Button, Card) and snap them together."
      codeTitle="src/lessons/01-ComponentsAndJsx.jsx"
      code={SAMPLE_CODE}
      takeaway="Every React UI starts with a function that starts with a capital letter and returns JSX. Use curly braces { } anytime you want to put a JavaScript value inside JSX."
    >
      <section className="card" aria-labelledby="demo-1-heading">
        <div className="card-header">
          <h2 id="demo-1-heading" className="card-title">
            Try it: Customize a reusable component
          </h2>
          <span className="card-badge">Interactive</span>
        </div>

        <div className="two-col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="field">
              <label htmlFor="jsx-name">Name inside {'{name}'}</label>
              <input
                id="jsx-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type a name..."
              />
            </div>

            <div className="field">
              <label htmlFor="jsx-badge">Badge label</label>
              <input
                id="jsx-badge"
                type="text"
                className="input"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="jsx-tone">Badge style</label>
              <select
                id="jsx-tone"
                className="select"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                <option value="info">Info (Blue)</option>
                <option value="success">Success (Green)</option>
                <option value="warning">Warning (Amber)</option>
              </select>
            </div>
          </div>

          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="field-hint">Live Rendered Output (same component used twice):</span>
            <WelcomeBanner name={name} badgeText={badgeText || 'Badge'} tone={tone} />
            <WelcomeBanner name="Maya" badgeText="Reused" tone="success" />
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="card-title" style={{ marginBottom: '0.6rem' }}>
          3 Quick JSX Rules to Remember
        </h2>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.35rem' }}>
          <li>
            Use <code className="inline-code">className</code> instead of HTML&apos;s{' '}
            <code className="inline-code">class</code> (because <code className="inline-code">class</code> is a reserved JavaScript keyword).
          </li>
          <li>
            Return a <strong>single parent element</strong> (or wrap siblings in a Fragment <code className="inline-code">&lt;&gt;...&lt;/&gt;</code>).
          </li>
          <li>
            Close every tag — even self-closing tags like <code className="inline-code">&lt;input /&gt;</code> and <code className="inline-code">&lt;img /&gt;</code>.
          </li>
        </ul>
      </section>
    </LessonShell>
  );
}
