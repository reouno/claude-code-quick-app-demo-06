import {
  dashboardStats,
  weeklySent,
  pipeline,
  agentActivity,
} from '../data/mockData.js'

export default function Dashboard() {
  const maxSent = Math.max(...weeklySent.map((d) => d.sent))
  const maxPipeline = Math.max(...pipeline.map((p) => p.count))

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <div className="eyebrow">Overview</div>
          <h1 className="page-title">Dashboard</h1>
        </div>
        <div className="page-meta">
          <span className="dot dot--live" />
          AI agents running · Last sync 2 min ago
        </div>
      </header>

      <section className="stats">
        {dashboardStats.map((s) => (
          <div key={s.key} className="stat">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-delta">{s.delta} vs last week</div>
          </div>
        ))}
      </section>

      <section className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Weekly Outreach</h2>
            <span className="panel-meta">sent / replies</span>
          </div>
          <div className="bars">
            {weeklySent.map((d) => (
              <div key={d.day} className="bar-col">
                <div className="bar-stack">
                  <div
                    className="bar bar--sent"
                    style={{ height: `${(d.sent / maxSent) * 100}%` }}
                    title={`Sent: ${d.sent}`}
                  />
                  <div
                    className="bar bar--reply"
                    style={{ height: `${(d.replies / maxSent) * 100}%` }}
                    title={`Replies: ${d.replies}`}
                  />
                </div>
                <div className="bar-label">{d.day}</div>
              </div>
            ))}
          </div>
          <div className="legend">
            <span><i className="sw sw--sent" /> sent</span>
            <span><i className="sw sw--reply" /> replies</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Pipeline</h2>
            <span className="panel-meta">funnel breakdown</span>
          </div>
          <div className="funnel">
            {pipeline.map((p) => (
              <div key={p.stage} className="funnel-row">
                <div className="funnel-stage">{p.stage}</div>
                <div className="funnel-track">
                  <div
                    className="funnel-bar"
                    style={{ width: `${(p.count / maxPipeline) * 100}%` }}
                  />
                </div>
                <div className="funnel-count">{p.count.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Agent Activity</h2>
          <span className="panel-meta">latest 6 events</span>
        </div>
        <ul className="activity">
          {agentActivity.map((a, i) => (
            <li key={i} className="activity-item">
              <span className="activity-time">{a.time}</span>
              <span className="activity-actor">{a.actor}</span>
              <span className="activity-action">{a.action}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
