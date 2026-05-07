import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { api } from '../api/client.js';
import AppHeader from '../components/AppHeader.jsx';
import DeviceForm from '../components/DeviceForm.jsx';
import DeviceList from '../components/DeviceList.jsx';
import ForecastGrid from '../components/ForecastGrid.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const initialDeviceForm = {
  name: '',
  description: '',
  endpoint: 'mock://device',
  thresholdEurMwh: 120,
  isCritical: false,
  connectionType: 'MOCK',
};

export default function DashboardPage() {
  const { logout } = useAuth();
  const [devices, setDevices] = useState([]);
  const [deviceForm, setDeviceForm] = useState(initialDeviceForm);
  const [price, setPrice] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  async function loadAll() {
    try {
      const [devicesResponse, priceResponse, forecastResponse, reportResponse] = await Promise.all([
        api.get('/devices'),
        api.get('/prices/current'),
        api.get('/prices/forecast'),
        api.get('/reports/savings'),
      ]);

      setDevices(devicesResponse.data);
      setPrice(priceResponse.data.price.priceEurMwh);
      setForecast(forecastResponse.data);
      setReport(reportResponse.data);
      setError('');
    } catch (dashboardError) {
      setError(dashboardError.response?.data?.message || 'Loading failed');
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');

    socket.on('price:update', data => {
      setPrice(data.priceEurMwh);
    });

    return () => socket.disconnect();
  }, []);

  async function addDevice(event) {
    event.preventDefault();

    await api.post('/devices', deviceForm);
    setDeviceForm(current => ({ ...current, name: '', description: '' }));
    loadAll();
  }

  async function sendCommand(deviceId, command) {
    await api.post(`/devices/${deviceId}/command`, { command });
    loadAll();
  }

  async function enableVacationMode() {
    await api.post('/devices/modes/vacation');
    loadAll();
  }

  return (
    <main className="dashboard-shell">
      <AppHeader onLogout={logout} onRefresh={loadAll} />

      {error && <div className="error-banner">{error}</div>}

      <section className="dashboard-grid">
        <StatCard
          title="Current price"
          value={`${price ?? '...'} €/MWh`}
          description="Automation checks thresholds and updates devices."
          actions={
            <>
              <button type="button" onClick={loadAll}>Refresh</button>
              <button type="button" className="ghost-button" onClick={enableVacationMode}>Vacation mode</button>
            </>
          }
        />

        <StatCard
          title="Savings"
          value={report ? `${report.saved} €` : '...'}
          description={report ? `${report.percent}% vs fixed price` : 'Waiting for report data'}
        />
      </section>

      <section className="card section-card">
        <div className="section-heading">
          <div>
            <div className="section-label">Device control</div>
            <h2>Add device</h2>
          </div>
        </div>
        <DeviceForm value={deviceForm} onChange={setDeviceForm} onSubmit={addDevice} />
      </section>

      <section className="card section-card">
        <div className="section-heading">
          <div>
            <div className="section-label">Fleet</div>
            <h2>Devices</h2>
          </div>
        </div>
        <DeviceList devices={devices} onCommand={sendCommand} />
      </section>

      <section className="card section-card">
        <div className="section-heading">
          <div>
            <div className="section-label">Forecast</div>
            <h2>24h forecast</h2>
          </div>
        </div>
        <ForecastGrid items={forecast} />
      </section>
    </main>
  );
}