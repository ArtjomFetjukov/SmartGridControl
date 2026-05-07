export default function DeviceList({ devices, onCommand }) {
  if (!devices.length) {
    return <p className="muted">No devices yet. Add the first one above.</p>;
  }

  return (
    <div className="devices-grid">
      {devices.map(device => (
        <article className="device-card" key={device.id}>
          <h3>{device.name}</h3>
          <p>{device.description || 'No description'}</p>
          <p className="muted">
            Status: <b>{device.status}</b> | Threshold: {device.thresholdEurMwh} €/MWh
          </p>
          <div className="inline-actions">
            <button type="button" onClick={() => onCommand(device.id, 'TURN_ON')}>ON</button>
            <button type="button" className="ghost-button" onClick={() => onCommand(device.id, 'TURN_OFF')}>OFF</button>
          </div>
        </article>
      ))}
    </div>
  );
}