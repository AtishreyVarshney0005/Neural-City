import { useMemo, useState } from 'react';
import {
  cityContext,
  cityList,
  mainCards,
  airQualityOverview,
  compareCities,
  aqiComparison,
  datasetInfo,
  insights
} from '../data/airQualityData';

const categoryStyles = {
  good: 'status-pill status-good',
  moderate: 'status-pill status-moderate',
  poor: 'status-pill status-poor'
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(cityList[0]);
  const [filteredCities, setFilteredCities] = useState(compareCities);
  const [activeSection, setActiveSection] = useState('Overview');

  const navItems = [
    'Overview',
    'City Ranking',
    'Performance',
    'Maps',
    'Compare Cities',
    'Trends',
    'Reports',
    'About'
  ];

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return compareCities;
    }
    return compareCities.filter((city) => city.city.toLowerCase().includes(query));
  }, [searchQuery]);

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    setFilteredCities(searchResults);
    const matchedCity = cityList.find((city) => city.city.toLowerCase() === query);
    if (matchedCity) {
      setSelectedCity(matchedCity);
    }
  };

  const handleDownloadReport = () => {
    const rows = [
      ['City', 'AQI Current', 'AQI Last Month', 'Change'],
      ...filteredCities.map((city) => [city.city, city.current, city.lastMonth, city.change])
    ];
    const csv = rows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `neural-city-aqi-report-${selectedCity.city.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-dot">N</div>
          <div className="logo-text">
            <h2>Neural City</h2>
            <p>City Ranking Dashboard</p>
          </div>
        </div>

        <ul className="nav-list">
          {navItems.map((item) => (
            <li
              key={item}
              className={`nav-item ${activeSection === item ? 'active' : ''}`}
              onClick={() => setActiveSection(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  setActiveSection(item);
                }
              }}
            >
              <span /> {item}
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <p>New Dataset Added</p>
          <small>Air Quality Index (AQI)</small>
          <small>CPCB Real-time Data</small>
          <p style={{ marginTop: '22px' }}>Neural City © 2024</p>
        </div>
      </aside>

      <main className="dashboard">
        <div className="dashboard-header">
          <div className="city-panel">
            <div>
              <p className="badge">{activeSection}</p>
              <h1 className="city-title">{selectedCity.city}</h1>
              <div className="city-subtitle">
                <span>{cityContext.country}</span>
                <span>•</span>
                <span>{cityContext.type}</span>
              </div>
            </div>
            <div className="select-chip">
              {selectedCity.city} <span>▼</span>
            </div>
          </div>

          <div className="search-bar">
            <input
              className="search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search city..."
            />
          </div>

          <div className="top-actions">
            <button className="btn secondary" onClick={handleSearch}>Search City</button>
            <button className="btn" onClick={handleDownloadReport}>Download Report</button>
            <div className="weather-chip">☀ {selectedCity.temp}</div>
          </div>
        </div>

        <section className="summary-grid">
          {mainCards.map((card) => (
            <div key={card.title} className="card">
              <p className="metric-label">{card.title}</p>
              <p className="metric-value">{card.value}</p>
              <p className="metric-label" style={{ marginTop: 8 }}>{card.subtitle}</p>
              {card.detail && <p className="metric-detail">{card.detail}</p>}
            </div>
          ))}
        </section>

        <section className="overview-grid">
          {airQualityOverview.map((item) => (
            <div key={item.pollutant} className="overview-card">
              <p className="metric-label">{item.pollutant}</p>
              <strong>{item.value}</strong>
              <small>{item.unit}</small>
              <p className={categoryStyles[item.type]} style={{ marginTop: 12 }}>{item.status}</p>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="card chart-card">
            <div className="card-header-row">
              <div>
                <h2>AQI Trend (Last 30 Days)</h2>
                <p>Daily AQI values show the intensity of air pollution over a month.</p>
              </div>
              <span className="badge">Source: CPCB</span>
            </div>
            <div className="chart-placeholder">Line chart placeholder</div>
          </div>

          <div className="card">
            <div className="card-header-row">
              <div>
                <h2>AQI Map - {cityContext.city}</h2>
                <p>Live readings across the metro to show pollution hotspots.</p>
              </div>
            </div>
            <div className="map-placeholder">Map placeholder</div>
          </div>
        </section>

        <section className="content-grid">
          <div className="card">
            <h2>Insights</h2>
            <div className="insights-list">
              {insights.map((text) => (
                <div key={text} className="insight-card">
                  <strong>Insight</strong>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="card table-card">
            <div className="card-header-row">
              <div>
                <h2>Compare Cities (AQI)</h2>
                <p>Current and last month air quality values for major metros.</p>
              </div>
              <a href="#" className="badge">View All Cities</a>
            </div>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>City</th>
                  <th>AQI (Current)</th>
                  <th>AQI (Last Month)</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                {compareCities.map((city) => (
                  <tr key={city.city}>
                    <td>{city.city}</td>
                    <td>{city.current}</td>
                    <td>{city.lastMonth}</td>
                    <td>{city.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <div className="card-header-row">
              <div>
                <h2>AQI Comparison (Current)</h2>
                <p>City-level index values for fast comparison.</p>
              </div>
            </div>
            <div className="bar-comparison">
              {aqiComparison.map((item) => (
                <div key={item.city} className="bar-row">
                  <span>{item.city}</span>
                  <div className="bar-visual">
                    <span style={{ width: `${Math.min(item.value, 300) / 3}%` }} />
                  </div>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="card dataset-card">
            <h2>About This Dataset</h2>
            <dl>
              <dt>Dataset</dt>
              <dd>{datasetInfo.dataset}</dd>
              <dt>Source</dt>
              <dd>{datasetInfo.source}</dd>
              <dt>Update Frequency</dt>
              <dd>{datasetInfo.frequency}</dd>
              <dt>Coverage</dt>
              <dd>{datasetInfo.coverage}</dd>
            </dl>
            <button className="btn secondary" style={{ marginTop: 18, width: '100%' }}>
              Learn More
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
