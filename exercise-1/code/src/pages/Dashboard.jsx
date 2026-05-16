import { useState, useEffect } from 'react';
import { Cloud, CloudRain, Sun, Wind, Activity, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch weather using open-meteo (no API key required)
    // Using default coordinates for a general view (e.g. Hyderabad: 17.38, 78.48)
    fetch('https://api.open-meteo.com/v1/forecast?latitude=17.3850&longitude=78.4867&current_weather=true')
      .then(res => res.json())
      .then(data => {
        setWeather(data.current_weather);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching weather:", err);
        setLoading(false);
      });
  }, []);

  const getWeatherIcon = (code) => {
    if (code === undefined) return <Sun size={32} color="#F59E0B" />;
    if (code <= 3) return <Sun size={32} color="#F59E0B" />; // clear / partly cloudy
    if (code >= 51 && code <= 67) return <CloudRain size={32} color="#3B82F6" />; // rain
    return <Cloud size={32} color="#9CA3AF" />; // cloudy/other
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1>Student Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Welcome back! Here's your overview for today.</p>
      </div>

      <div className="grid">
        {/* Weather Widget */}
        <div className="card glass-panel" style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', border: 'none' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0369a1' }}>
            <Wind size={20} /> Current Weather
          </h3>
          {loading ? (
            <p>Loading weather...</p>
          ) : weather ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              {getWeatherIcon(weather.weathercode)}
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0369a1', lineHeight: '1' }}>
                  {weather.temperature}°C
                </div>
                <div style={{ color: '#0284c7', marginTop: '0.25rem' }}>
                  Wind: {weather.windspeed} km/h
                </div>
              </div>
            </div>
          ) : (
            <p>Could not load weather data.</p>
          )}
        </div>

        {/* Quick Stats */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '50%', color: '#16a34a' }}>
              <Activity size={32} />
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>Average Score</p>
              <h2 style={{ margin: 0 }}>78%</h2>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '50%', color: '#d97706' }}>
              <Clock size={32} />
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>Hours Studied</p>
              <h2 style={{ margin: 0 }}>12.5 h</h2>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem' }}>
        <h2>Quick Links</h2>
        <div className="grid" style={{ marginTop: '1.5rem' }}>
          <Link to="/subjects" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
            <div style={{ padding: '0.75rem', background: 'var(--background)', borderRadius: '0.5rem', color: 'var(--primary)' }}>
              <BookOpen size={24} />
            </div>
            <div style={{ fontWeight: '600' }}>Browse Subjects &rarr;</div>
          </Link>
          
          <Link to="/mock-tests" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
            <div style={{ padding: '0.75rem', background: 'var(--background)', borderRadius: '0.5rem', color: 'var(--secondary)' }}>
              <Activity size={24} />
            </div>
            <div style={{ fontWeight: '600' }}>Take a Mock Test &rarr;</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
