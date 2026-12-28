import { createContext, useContext, useState } from 'react';
import { LessonShell } from '../components/LessonShell';

// Context lets data jump straight to deeply nested children without passing props through every layer.
const AccentContext = createContext('#0284c7');

// Sibling A: edits the shared temperature
function CelsiusInput({ celsius, onChange }) {
  return (
    <div className="field">
      <label htmlFor="temp-c">Sibling A — Celsius (°C)</label>
      <input
        id="temp-c"
        type="number"
        className="input"
        value={celsius}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

// Sibling B: displays the synced value from the parent
function FahrenheitReadout({ celsius }) {
  const numeric = Number(celsius);
  const fahrenheit = Number.isNaN(numeric) || celsius === '' ? '—' : ((numeric * 9) / 5 + 32).toFixed(1);
  const accent = useContext(AccentContext);

  return (
    <div className="profile-card" style={{ borderColor: accent }}>
      <span className="field-hint">Sibling B — Fahrenheit (°F)</span>
      <div className="stat-number" style={{ color: accent }}>
        {fahrenheit}°F
      </div>
      <span className="field-hint">
        {numeric >= 100 ? 'Water is boiling!' : numeric <= 0 && celsius !== '' ? 'Water is freezing!' : 'Liquid water'}
      </span>
    </div>
  );
}

// Deeply nested child reading directly from Context (no props needed!)
function DeepBadge() {
  const accent = useContext(AccentContext);
  return (
    <span
      className="pill"
      style={{ background: `${accent}1a`, color: accent, border: `1px solid ${accent}44` }}
    >
      Reading accent ({accent}) directly via useContext()
    </span>
  );
}

const SAMPLE_CODE = `// 1. Lifting State Up — put shared state in the closest common parent
function TemperatureConverter() {
  const [celsius, setCelsius] = useState('25');
  return (
    <>
      <CelsiusInput celsius={celsius} onChange={setCelsius} />
      <FahrenheitReadout celsius={celsius} />
    </>
  );
}

// 2. Context — share global values (theme, user) without prop drilling
const ThemeContext = createContext('#0284c7');

function DeepChild() {
  const color = useContext(ThemeContext);
  return <span style={{ color }}>Synced color!</span>;
}`;

export default function SharingState({ totalSteps }) {
  const [celsius, setCelsius] = useState('25');
  const [accentColor, setAccentColor] = useState('#0284c7');

  return (
    <LessonShell
      step={8}
      totalSteps={totalSteps}
      title="Sharing State & Context"
      summary="When two sibling components need the same data, you 'lift state up' to their parent so both stay in sync. For app-wide values like themes or the logged-in user, React Context lets deeply nested components read data directly."
      analogy="Lifting state up is like two siblings sharing a single calendar on the kitchen fridge (Parent) instead of keeping two mismatched paper calendars in their bedrooms. Context is like a building's intercom system that broadcasts directly to any room."
      codeTitle="src/lessons/08-SharingState.jsx"
      code={SAMPLE_CODE}
      takeaway="Start by lifting state up to the closest parent. Reach for createContext + useContext when passing props through many middle layers becomes messy."
    >
      <AccentContext.Provider value={accentColor}>
        <section className="card" aria-labelledby="demo-8-heading">
          <div className="card-header">
            <h2 id="demo-8-heading" className="card-title">
              Try it: Sync two siblings &amp; broadcast a Context color
            </h2>
            <span className="card-badge">Parent + Context</span>
          </div>

          <div className="two-col">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <CelsiusInput celsius={celsius} onChange={setCelsius} />

              <div className="field">
                <label>Context accent color (skips prop passing)</label>
                <div className="btn-row">
                  {[
                    { label: 'Ocean', value: '#0284c7' },
                    { label: 'Emerald', value: '#059669' },
                    { label: 'Amber', value: '#b45309' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`btn btn-sm ${accentColor === option.value ? 'btn-primary' : ''}`}
                      onClick={() => setAccentColor(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <DeepBadge />
              </div>
            </div>

            <div className="preview-surface">
              <FahrenheitReadout celsius={celsius} />
            </div>
          </div>
        </section>
      </AccentContext.Provider>
    </LessonShell>
  );
}
