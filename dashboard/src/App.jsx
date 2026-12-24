
import { useState } from 'react'
import './App.css'

const developers = [
  { name: 'Alex Morgan', role: 'Frontend Developer', activity: 92, focus: '3h 42m', status: 'Active' },
  { name: 'Sarah Chen', role: 'Backend Developer', activity: 85, focus: '3h 18m', status: 'Active' },
  { name: 'James Wilson', role: 'Full Stack Developer', activity: 68, focus: '2h 45m', status: 'Away' },
  { name: 'Emma Davis', role: 'UI/UX Developer', activity: 74, focus: '2h 56m', status: 'Active' },
]

const activityByRange = {
  7: [
    { day: 'Mon', value: 65 }, { day: 'Tue', value: 82 },
    { day: 'Wed', value: 55 }, { day: 'Thu', value: 90 },
    { day: 'Fri', value: 72 }, { day: 'Sat', value: 40 },
    { day: 'Sun', value: 25 },
  ],
  30: [
    { day: 'Week 1', value: 65 }, { day: 'Week 2', value: 82 },
    { day: 'Week 3', value: 55 }, { day: 'Week 4', value: 90 },
  ],
  90: [
    { day: 'W1', value: 55 }, { day: 'W2', value: 70 },
    { day: 'W3', value: 62 }, { day: 'W4', value: 85 },
    { day: 'W5', value: 75 }, { day: 'W6', value: 90 },
    { day: 'W7', value: 68 }, { day: 'W8', value: 80 },
    { day: 'W9', value: 72 }, { day: 'W10', value: 88 },
    { day: 'W11', value: 65 }, { day: 'W12', value: 78 },
  ],
}

const activities = [
  { icon: '⌨', title: 'Coding session started', detail: 'Alex Morgan · Frontend', time: '2 min ago' },
  { icon: '✓', title: 'Focus session completed', detail: 'Sarah Chen · Backend', time: '18 min ago' },
  { icon: '↻', title: 'Context switch detected', detail: 'James Wilson · Full Stack', time: '32 min ago' },
  { icon: '⌘', title: 'Development activity recorded', detail: 'Emma Davis · UI/UX', time: '45 min ago' },
]

function App() {
  const [range, setRange] = useState('7')
  const [search, setSearch] = useState('')

  const weeklyActivity = activityByRange[range]

  const filteredDevelopers = developers.filter((dev) =>
    dev.name.toLowerCase().includes(search.toLowerCase()) ||
    dev.role.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>Cogni<span className="brand-light">Stream</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav>
          <a className="nav-link active" href="#overview"><span>▦</span> Overview</a>
          <a className="nav-link" href="#developers"><span>♙</span> Developers</a>
          <a className="nav-link" href="#activity"><span>◷</span> Activity</a>
          <a className="nav-link" href="#focus"><span>◎</span> Focus Analytics</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-label">SYSTEM</div>
          <a className="nav-link" href="#settings"><span>⚙</span> Settings</a>
          <div className="profile">
            <div className="avatar">HA</div>
            <div><strong>Harshit</strong><small>Dashboard Member</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / <strong>Overview</strong></div>
            <h1>Developer Overview</h1>
            <p className="muted">Monitor development activity and focus patterns.</p>
          </div>

          <div className="top-actions">
            <span className="live"><i /> Demo data</span>

            <select
              className="date-button"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>

            <div className="top-avatar">HA</div>
          </div>
        </header>

        <section className="stats-grid" id="overview">
          <article className="stat-card">
            <div className="stat-top"><span>Active Developers</span><span className="stat-icon purple">♙</span></div>
            <div className="stat-number">12 <small>/ 16</small></div>
            <div className="stat-note positive">↑ 8.2% <span>vs previous week</span></div>
          </article>

          <article className="stat-card">
            <div className="stat-top"><span>Coding Activity</span><span className="stat-icon blue">⌨</span></div>
            <div className="stat-number">84.6<small>%</small></div>
            <div className="stat-note positive">↑ 5.4% <span>vs previous week</span></div>
          </article>

          <article className="stat-card">
            <div className="stat-top"><span>Focus Sessions</span><span className="stat-icon green">◎</span></div>
            <div className="stat-number">186</div>
            <div className="stat-note positive">↑ 12.3% <span>vs previous week</span></div>
          </article>

          <article className="stat-card">
            <div className="stat-top"><span>Context Switches</span><span className="stat-icon orange">↔</span></div>
            <div className="stat-number">248</div>
            <div className="stat-note negative">↓ 3.1% <span>vs previous week</span></div>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel chart-panel" id="activity">
            <div className="panel-heading">
              <div>
                <h2>Weekly Activity</h2>
                <p className="muted">Developer activity throughout the selected period</p>
              </div>
              <span className="chart-label">
                {range === '7' ? 'Daily score' : 'Weekly score'}
              </span>
            </div>

            <div className="chart">
              {weeklyActivity.map((item) => (
                <div className="bar-column" key={item.day}>
                  <span className="bar-value">{item.value}%</span>
                  <div className="bar-track">
                    <div className="bar" style={{ height: `${item.value}%` }} />
                  </div>
                  <span className="bar-day">{item.day}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel focus-panel" id="focus">
            <div className="panel-heading">
              <div>
                <h2>Focus Overview</h2>
                <p className="muted">Estimated activity-based indicators</p>
              </div>
            </div>

            <div className="focus-score">
              <div className="score-ring">
                <div><strong>78</strong><small>/100</small></div>
              </div>
              <div>
                <strong className="score-title">Focus score</strong>
                <p className="muted">Illustrative demo score</p>
              </div>
            </div>

            <div className="metric-row"><span>Focused activity</span><strong>76%</strong></div>
            <div className="progress"><div style={{ width: '76%' }} /></div>

            <div className="metric-row"><span>Interruption indicator</span><strong>24%</strong></div>
            <div className="progress orange-progress"><div style={{ width: '24%' }} /></div>

            <p className="disclaimer">
              These are activity-based estimates, not direct measurements of attention or mental state.
            </p>
          </article>
        </section>

        <section className="panel developers-panel" id="developers">
          <div className="panel-heading">
            <div>
              <h2>Developer Performance</h2>
              <p className="muted">Activity indicators by developer</p>
            </div>
            <input
              className="date-button"
              type="search"
              placeholder="Search developers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>DEVELOPER</th>
                  <th>ACTIVITY SCORE</th>
                  <th>FOCUS TIME</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredDevelopers.map((dev) => (
                  <tr key={dev.name}>
                    <td>
                      <div className="developer-cell">
                        <div className="avatar">
                          {dev.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <strong>{dev.name}</strong>
                          <small>{dev.role}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="activity-cell">
                        <strong>{dev.activity}%</strong>
                        <div className="mini-progress">
                          <div style={{ width: `${dev.activity}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>{dev.focus}</td>
                    <td>
                      <span className={`status ${dev.status.toLowerCase()}`}>
                        {dev.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredDevelopers.length === 0 && (
                  <tr>
                    <td colSpan="4">No developers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent Activity</h2>
              <p className="muted">Latest recorded developer events</p>
            </div>
          </div>

          <div className="activity-list">
            {activities.map((item, index) => (
              <div className="activity-item" key={index}>
                <div className="activity-icon">{item.icon}</div>
                <div className="activity-description">
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
                <span className="activity-time">{item.time}</span>
              </div>
            ))}
          </div>
        </section>

        <footer>
          © 2026 CogniStream · Developer Flow-State Analytics
          <span>Dashboard preview · Sample data</span>
        </footer>
      </main>
    </div>
  )
}

export default App
