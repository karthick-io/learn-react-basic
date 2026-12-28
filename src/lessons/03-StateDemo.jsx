import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

// Notice this plain variable lives outside React state.
// Changing it won't tell React to re-render the screen!
let plainVariableCount = 0;

const SAMPLE_CODE = `import { useState } from 'react';

function Counter() {
  // count = current value
  // setCount = function that updates count AND re-renders the UI
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`;

export default function StateDemo({ totalSteps }) {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [plainClicks, setPlainClicks] = useState(0); // Only used for a hint label

  function handlePlainClick() {
    plainVariableCount += 1;
    // Intentionally NOT calling setPlainClicks here — wait until next state change!
    console.log('Plain variable is now:', plainVariableCount, '(screen did not re-render!)');
  }

  return (
    <LessonShell
      step={3}
      totalSteps={totalSteps}
      title="State (useState)"
      summary="State is a component's built-in memory. Whenever state changes via its setter function, React automatically re-renders the component so the screen stays in sync."
      analogy="Think of a whiteboard vs a sticky note in your pocket. Updating a normal variable is like writing on a sticky note in your pocket — nobody can see it changed. Calling setState is like updating the whiteboard so everyone immediately sees the new number."
      codeTitle="src/lessons/03-StateDemo.jsx"
      code={SAMPLE_CODE}
      takeaway="Never update UI data with plain variables or direct mutation. Always use the setter returned by useState() so React knows to redraw the screen."
    >
      <section className="card" aria-labelledby="demo-3-heading">
        <div className="card-header">
          <h2 id="demo-3-heading" className="card-title">
            Try it: React State vs a Plain JavaScript Variable
          </h2>
          <span className="card-badge">useState Hook</span>
        </div>

        <div className="two-col">
          {/* React State Side */}
          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="pill pill-success">React State</span>
              <span className="field-hint">Auto re-renders</span>
            </div>

            <div className="stat-number" aria-live="polite">
              {count}
            </div>

            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={() => setCount((c) => c + step)}>
                +{step}
              </button>
              <button type="button" className="btn" onClick={() => setCount((c) => c - step)}>
                −{step}
              </button>
              <button type="button" className="btn" onClick={() => setCount(0)}>
                Reset
              </button>
            </div>

            <div className="field" style={{ maxWidth: '160px' }}>
              <label htmlFor="step-size">Step size</label>
              <select
                id="step-size"
                className="select"
                value={step}
                onChange={(e) => setStep(Number(e.target.value))}
              >
                <option value={1}>1</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
            </div>
          </div>

          {/* Plain Variable Comparison Side */}
          <div className="preview-surface" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="pill pill-warning">Plain Variable</span>
              <span className="field-hint">No re-render!</span>
            </div>

            <div className="stat-number">{plainVariableCount}</div>

            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Click below — the variable increments in memory, but React doesn&apos;t know!
              Click <strong>+{step}</strong> on the left afterwards to suddenly see it catch up.
            </p>

            <div className="btn-row">
              <button type="button" className="btn" onClick={handlePlainClick}>
                Increment plain variable
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  plainVariableCount = 0;
                  setPlainClicks((n) => n + 1);
                }}
                aria-label={`Sync plain variable display (synced ${plainClicks} times)`}
              >
                Force sync
              </button>
            </div>
          </div>
        </div>
      </section>
    </LessonShell>
  );
}
