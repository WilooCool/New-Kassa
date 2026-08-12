const navItems = ['Home', 'Solutions', 'Products', 'Why Kassa', 'About Us', 'Clients', 'Contact'];
const featureCards = [
  { title: 'Track', description: 'Know the location and movement of every vehicle in real time.' },
  { title: 'Protect', description: 'Improve driver safety with speed monitoring, alerts and geofencing.' },
  { title: 'Optimize', description: 'Use fleet data and reports to reduce fuel consumption and operating costs.' }
];
const solutions = [
  { title: 'Fleet Management', subtitle: 'Complete visibility and control over your whole fleet.', color: '#3a72f7' },
  { title: 'GPS Vehicle Tracking', subtitle: 'Real-time vehicle location, history, routes and activity monitoring.', color: '#7c3aed' },
  { title: 'Speed Limiter', subtitle: 'Improve road safety and control vehicle speed with intelligent speed management.', color: '#f97316' },
  { title: 'Motorcycle Tracking', subtitle: 'Keep motorcycles and other mobile assets visible and secure.', color: '#0ea5e9' },
  { title: 'Fuel Monitoring', subtitle: 'Monitor fuel consumption and identify unusual usage.', color: '#22c55e' },
  { title: 'Asset Tracking', subtitle: 'Track valuable mobile assets wherever they move.', color: '#f43f5e' }
];

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">K</span>
          <div>
            <div className="brand-name">KASSA</div>
            <div className="brand-note">Software Tracking</div>
          </div>
        </div>

        <nav className="nav-links">
          {navItems.map((item) => (
            <a key={item} href="#">{item}</a>
          ))}
        </nav>

        <div className="top-actions">
          <button className="btn-outline">Client Login</button>
          <button className="btn-primary">Request a Demo</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow">SMART FLEET MANAGEMENT • GPS TRACKING • VEHICLE SAFETY</div>
            <h1>Know Where Your Fleet Is. Know What It’s Doing.</h1>
            <p>Manage your vehicles, monitor driver behavior, control speed, reduce operational costs and keep your fleet moving — all from one powerful platform.</p>
            <div className="hero-actions">
              <button className="btn-primary">Request a Demo</button>
              <button className="btn-secondary">Explore Solutions</button>
            </div>
            <div className="hero-stats">
              <div>
                <strong>10+</strong>
                <span>Years of Experience</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Fleet Visibility</span>
              </div>
              <div>
                <strong>1000+</strong>
                <span>Vehicles Managed</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-card">
              <div className="dashboard-header">
                <span>Total Vehicles</span>
                <strong>125</strong>
                <span className="dashboard-pill active">Active <strong>98</strong></span>
                <span className="dashboard-pill idle">Idle <strong>20</strong></span>
                <span className="dashboard-pill alert">Alerts <strong>7</strong></span>
              </div>
              <div className="map-panel">Map preview with vehicle markers</div>
              <div className="dashboard-footer">
                <div>
                  <span>Speed Alert</span>
                  <strong>AA-02-3456 exceeded speed limit</strong>
                </div>
                <div>
                  <span>Fuel Today</span>
                  <strong>250 L</strong>
                </div>
                <div>
                  <span>Trips Today</span>
                  <strong>32</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trusted-section">
          <p>Trusted by organizations across Ethiopia</p>
          <div className="trusted-logos">
            <span>World Health Org</span>
            <span>Addis Ababa University</span>
            <span>Jhpiego</span>
            <span>The Carter Center</span>
            <span>Horizon</span>
            <span>Electro Power</span>
            <span>Habesha Cement</span>
          </div>
        </section>

        <section className="overview-grid">
          <div className="overview-card">
            <h2>Managing a fleet shouldn’t mean guessing.</h2>
            <div className="overview-items">
              <div>Where are your vehicles?</div>
              <div>Are drivers exceeding the speed limit?</div>
              <div>How much fuel is being consumed?</div>
            </div>
          </div>
          <div className="overview-card accent">
            <h2>Kassa gives you the answers.</h2>
            <div className="overview-items">
              <div>Live vehicle tracking</div>
              <div>Trip history & playback</div>
              <div>Geofencing</div>
              <div>Fuel monitoring</div>
              <div>Speed monitoring</div>
              <div>Vehicle reports</div>
              <div>Driver activity</div>
              <div>Alerts & notifications</div>
              <div>Maintenance reminders</div>
              <div>Mileage tracking</div>
            </div>
          </div>
        </section>

        <section className="solutions-section">
          <h2>Solutions built for the way you operate</h2>
          <div className="solutions-grid">
            {solutions.map((solution) => (
              <div className="solution-card" key={solution.title} style={{ borderTopColor: solution.color }}>
                <div className="solution-icon" style={{ background: solution.color }} />
                <h3>{solution.title}</h3>
                <p>{solution.subtitle}</p>
                <a href="#">Learn More →</a>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
