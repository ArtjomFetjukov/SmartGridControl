export default function AppHeader({ onLogout, onRefresh }) {
  return (
    <header className="app-header">
      <div>
        <div className="section-label">Smart grid dashboard</div>
        <h1>Nutika Elektrivõrgu Juhtimiskeskus</h1>
      </div>

      <div className="header-actions">
        <button type="button" className="ghost-button" onClick={onRefresh}>Sync</button>
        <button type="button" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}