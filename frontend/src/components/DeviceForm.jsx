export default function DeviceForm({ value, onChange, onSubmit }) {
  function updateField(field) {
    return event =>
      onChange(current => ({
        ...current,
        [field]: field === 'thresholdEurMwh' ? Number(event.target.value) : event.target.type === 'checkbox' ? event.target.checked : event.target.value,
      }));
  }

  return (
    <form className="device-form" onSubmit={onSubmit}>
      <input placeholder="Name" value={value.name} onChange={updateField('name')} />
      <input placeholder="Description" value={value.description} onChange={updateField('description')} />
      <input placeholder="Endpoint" value={value.endpoint} onChange={updateField('endpoint')} />
      <input type="number" value={value.thresholdEurMwh} onChange={updateField('thresholdEurMwh')} />
      <label className="checkbox-row">
        <input type="checkbox" checked={value.isCritical} onChange={updateField('isCritical')} />
        Critical
      </label>
      <button type="submit">Add device</button>
    </form>
  );
}