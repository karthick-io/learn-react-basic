import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

const SAMPLE_CODE = `function FeedbackForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(event) {
    event.preventDefault(); // Prevent full page reload!
    if (!name.trim() || !message.trim()) return;
    setSubmitted({ name, message });
    setName('');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}`;

export default function EventsAndForms({ totalSteps }) {
  const [name, setName] = useState('');
  const [favorite, setFavorite] = useState('Components');
  const [note, setNote] = useState('');
  const [touched, setTouched] = useState({ name: false, note: false });
  const [submittedData, setSubmittedData] = useState(null);

  const nameError = touched.name && name.trim().length < 2 ? 'Please enter at least 2 characters.' : '';
  const noteError =
    touched.note && note.trim().length < 5 ? 'Please write a short note (at least 5 characters).' : '';

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, note: true });

    if (name.trim().length < 2 || note.trim().length < 5) {
      return;
    }

    setSubmittedData({
      name: name.trim(),
      favorite,
      note: note.trim(),
      time: new Date().toLocaleTimeString(),
    });
    setName('');
    setNote('');
    setTouched({ name: false, note: false });
  }

  return (
    <LessonShell
      step={4}
      totalSteps={totalSteps}
      title="Events & Controlled Forms"
      summary="React listens to user actions using camelCase event props like onClick, onChange, and onSubmit. In a controlled form, React state is the single source of truth for every input value."
      analogy="A controlled input is like filling out a form while a helpful assistant copies every letter you type straight into a notebook (state). At any moment, the assistant knows exactly what is written and can validate or clear it."
      codeTitle="src/lessons/04-EventsAndForms.jsx"
      code={SAMPLE_CODE}
      takeaway="Always call event.preventDefault() inside form submit handlers so the browser doesn't reload the entire page and wipe out your React state."
    >
      <section className="card" aria-labelledby="demo-4-heading">
        <div className="card-header">
          <h2 id="demo-4-heading" className="card-title">
            Try it: Submit a controlled form
          </h2>
          <span className="card-badge">onChange + onSubmit</span>
        </div>

        <div className="two-col">
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="field">
              <label htmlFor="form-name">Your name</label>
              <input
                id="form-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'form-name-error' : undefined}
                placeholder="e.g. Karthick"
              />
              {nameError && (
                <p id="form-name-error" className="field-error" role="alert">
                  {nameError}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="form-favorite">Favorite concept so far</label>
              <select
                id="form-favorite"
                className="select"
                value={favorite}
                onChange={(e) => setFavorite(e.target.value)}
              >
                <option>Components &amp; JSX</option>
                <option>Props</option>
                <option>State (useState)</option>
                <option>Lifecycle (useEffect)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="form-note">Quick takeaway note</label>
              <textarea
                id="form-note"
                rows={3}
                className="textarea"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, note: true }))}
                aria-invalid={Boolean(noteError)}
                aria-describedby={noteError ? 'form-note-error' : 'form-note-hint'}
                placeholder="What clicked for you?"
                maxLength={140}
              />
              <p id="form-note-hint" className="field-hint">
                {note.length} / 140 characters
              </p>
              {noteError && (
                <p id="form-note-error" className="field-error" role="alert">
                  {noteError}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Submit note
            </button>
          </form>

          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="field-hint">Live State Snapshot:</span>
            <pre
              style={{
                margin: 0,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.75rem',
                overflowX: 'auto',
              }}
            >
              {JSON.stringify({ name, favorite, note }, null, 2)}
            </pre>

            {submittedData && (
              <div
                className="profile-card"
                style={{ borderColor: '#86efac', background: 'var(--success-soft)' }}
                role="status"
              >
                <strong style={{ color: 'var(--success)', fontSize: '0.88rem' }}>
                  Submitted at {submittedData.time}!
                </strong>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#14532d' }}>
                  <strong>{submittedData.name}</strong> picked <em>{submittedData.favorite}</em>:{' '}
                  &ldquo;{submittedData.note}&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </LessonShell>
  );
}
