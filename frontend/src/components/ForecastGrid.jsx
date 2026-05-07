export default function ForecastGrid({ items }) {
  if (!items.length) {
    return <p className="muted">Forecast is not available yet.</p>;
  }

  return (
    <div className="forecast-grid">
      {items.map((item, index) => (
        <span key={`${item.time}-${index}`} className="forecast-tile">
          {new Date(item.time).getHours()}:00
          <br />
          <b>{item.priceEurMwh}</b>
        </span>
      ))}
    </div>
  );
}