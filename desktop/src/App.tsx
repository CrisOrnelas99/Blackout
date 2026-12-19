import logoURL from '../logo.png';

// This file renders the minimal trusted Blackout workspace shell.
// App displays the initial foundation status without exposing unfinished workflows.
export function App() {
  return (
    <main className="workspace-shell">
      <img className="brand-logo" src={logoURL} alt="Blackout security searchlight logo" />
      <p className="eyebrow">Integrated Security Environment</p>
      <h1>Blackout</h1>
      <p className="status">Desktop foundation is running.</p>
    </main>
  );
}
