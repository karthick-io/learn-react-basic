import { useEffect, useState } from 'react';
import { LessonShell } from '../components/LessonShell';

/**
 * Child component whose lifecycle we observe live.
 * - Mount:   runs setup effect and starts an interval timer.
 * - Update:  re-runs the count effect whenever `count` changes.
 * - Unmount: runs the cleanup function to stop the timer (prevents memory leaks!).
 */
function LiveLifecycleChild({ onLog, onPhase }) {
  const [count, setCount] = useState(0);
  const [secondsAlive, setSecondsAlive] = useState(0);

  // 1) Mount & Unmount effect (empty dependency array `[]`)
  useEffect(() => {
    onPhase('mount');
    onLog('mount', 'Child mounted -> started 1-second timer');

    const timerId = setInterval(() => {
      setSecondsAlive((s) => s + 1);
    }, 1000);

    // Cleanup runs when the component is unmounted (removed from screen)
    return () => {
      clearInterval(timerId);
      onPhase('unmount');
      onLog('cleanup', 'Cleanup ran -> cleared interval timer');
      onLog('unmount', 'Child unmounted (removed from the DOM)');
    };
  }, [onLog, onPhase]);

  // 2) Update effect (runs whenever `count` changes)
  useEffect(() => {
    if (count === 0) return; // Skip the very first render to highlight real updates
    onPhase('update');
    onLog('update', `Child updated -> count changed to ${count}`);
  }, [count, onLog, onPhase]);

  return (
    <div className="profile-card" style={{ borderColor: '#7dd3fc', background: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <strong style={{ fontSize: '0.96rem' }}>&lt;LiveLifecycleChild /&gt;</strong>
        <span className="pill pill-success">Mounted</span>
      </div>

      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
        Alive for <strong>{secondsAlive}s</strong> (powered by <code className="inline-code">setInterval</code> inside{' '}
        <code className="inline-code">useEffect</code>).
      </p>

      <div className="btn-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setCount((c) => c + 1)}>
          Update count ({count})
        </button>
        <button type="button" className="btn btn-sm" onClick={() => setCount(0)}>
          Reset count
        </button>
      </div>
    </div>
  );
}

const SAMPLE_CODE = `import { useEffect, useState } from 'react';

function LiveTimer() {
  const [count, setCount] = useState(0);

  // 1. Runs once on MOUNT, and cleanup runs on UNMOUNT
  useEffect(() => {
    console.log('Mounted: starting timer');
    const id = setInterval(() => console.log('tick'), 1000);

    return () => {
      clearInterval(id);
      console.log('Unmounted: timer cleaned up!');
    };
  }, []); // <-- empty array = Mount & Unmount only

  // 2. Runs on every UPDATE when [count] changes
  useEffect(() => {
    console.log('Updated: count is now', count);
  }, [count]); // <-- dependency array controls when it re-runs

  return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;
}`;

export default function LifecycleDemo({ totalSteps }) {
  const [isMounted, setIsMounted] = useState(true);
  const [activePhase, setActivePhase] = useState('mount');
  const [logs, setLogs] = useState([]);

  // Stable callbacks so the child's mount effect only fires on actual mount/unmount
  const addLog = useState(() => (type, message) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, time, type, message }, ...prev].slice(0, 18));
  })[0];

  const handlePhase = useState(() => (phase) => {
    setActivePhase(phase);
  })[0];

  return (
    <LessonShell
      step={7}
      totalSteps={totalSteps}
      title="Component Lifecycle (useEffect)"
      summary="Every React component goes through three life stages: Mount (appears on screen), Update (data changes), and Unmount (removed from screen). The useEffect hook lets you run side effects — like timers, subscriptions, or API calls — at the right moment."
      analogy="Think of a component like a hotel guest: Check-in (Mount) sets up the room, During the stay (Update) housekeeping refreshes towels when needed, and Check-out (Unmount) turns off the lights and clears the room."
      codeTitle="src/lessons/07-LifecycleDemo.jsx"
      code={SAMPLE_CODE}
      takeaway="Always return a cleanup function from useEffect when you start a timer, event listener, or subscription — otherwise it keeps running in the background after the component disappears!"
    >
      {/* Visual 3-Stage Lifecycle Cards */}
      <div className="phase-grid" aria-label="Component lifecycle phases">
        <div className={`phase-card ${activePhase === 'mount' ? 'active-mount' : ''}`}>
          <p className="phase-title">1. Mount</p>
          <p className="phase-desc">Component enters the page. Run initial setup inside <code className="inline-code">useEffect(..., [])</code>.</p>
        </div>
        <div className={`phase-card ${activePhase === 'update' ? 'active-update' : ''}`}>
          <p className="phase-title">2. Update</p>
          <p className="phase-desc">State or props change. Re-run effect when values in <code className="inline-code">[deps]</code> change.</p>
        </div>
        <div className={`phase-card ${activePhase === 'unmount' ? 'active-unmount' : ''}`}>
          <p className="phase-title">3. Unmount</p>
          <p className="phase-desc">Component leaves the page. The returned <code className="inline-code">cleanup()</code> function runs.</p>
        </div>
      </div>

      {/* Live Interactive Sandbox */}
      <section className="card" aria-labelledby="demo-7-heading">
        <div className="card-header">
          <h2 id="demo-7-heading" className="card-title">
            Try it: Mount, Update, and Unmount a component live
          </h2>
          <div className="btn-row">
            <button
              type="button"
              className={`btn btn-sm ${isMounted ? 'btn-danger' : 'btn-primary'}`}
              onClick={() => setIsMounted((m) => !m)}
            >
              {isMounted ? 'Unmount child' : 'Mount child'}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setLogs([])}>
              Clear log
            </button>
          </div>
        </div>

        <div className="two-col">
          <div className="preview-surface" style={{ minHeight: '140px', display: 'grid', alignItems: 'center' }}>
            {isMounted ? (
              <LiveLifecycleChild onLog={addLog} onPhase={handlePhase} />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <p style={{ margin: '0 0 0.4rem' }}>Component is currently <strong>unmounted</strong>.</p>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>Notice the timer stopped cleanly! Click &ldquo;Mount child&rdquo; to recreate it.</p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <span className="field-hint">Live Lifecycle Event Log (newest first):</span>
            <div className="log-console" role="log" aria-live="polite" aria-label="Lifecycle event log">
              {logs.length === 0 ? (
                <span style={{ color: '#a8a29e' }}>Interact with the child component to see events...</span>
              ) : (
                logs.map((entry) => (
                  <div key={entry.id} className="log-entry">
                    <span className="log-time">{entry.time}</span>
                    <span className={`log-type-${entry.type}`}>[{entry.type.toUpperCase()}]</span>
                    <span>{entry.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modern Hooks vs Older Class Lifecycle Methods */}
      <section className="card">
        <h2 className="card-title" style={{ marginBottom: '0.7rem' }}>
          Cheat Sheet: Hooks vs Classic Class Lifecycle Methods
        </h2>
        <div className="table-scroll">
          <table className="concept-table">
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">Modern React (Hooks)</th>
                <th scope="col">Legacy Class Components</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Mount</strong> (born)</td>
                <td><code className="inline-code">useEffect(() =&gt; {'{ ... }'}, [])</code></td>
                <td><code className="inline-code">componentDidMount()</code></td>
              </tr>
              <tr>
                <td><strong>Update</strong> (changes)</td>
                <td><code className="inline-code">useEffect(() =&gt; {'{ ... }'}, [dep])</code></td>
                <td><code className="inline-code">componentDidUpdate()</code></td>
              </tr>
              <tr>
                <td><strong>Unmount</strong> (removed)</td>
                <td><code className="inline-code">return () =&gt; {'{ cleanup }'}</code></td>
                <td><code className="inline-code">componentWillUnmount()</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </LessonShell>
  );
}
