import { Link, useParams } from 'react-router-dom'
import { leads, leadTimelines } from '../data/mockData.js'
import { StatusPill } from './Leads.jsx'

export default function LeadDetail() {
  const { id } = useParams()
  const lead = leads.find((l) => l.id === id)

  if (!lead) {
    return (
      <div className="page">
        <Link to="/leads" className="back-link">← Back to Leads</Link>
        <div className="empty">Lead not found.</div>
      </div>
    )
  }

  const timeline = leadTimelines[lead.id] || []
  const sentCount = timeline.filter((t) => t.type === 'sent').length
  const openCount = timeline.filter((t) => t.type === 'open').length
  const replyCount = timeline.filter((t) => t.type === 'reply').length

  return (
    <div className="page">
      <Link to="/leads" className="back-link">← Back to Leads</Link>

      <header className="page-header lead-header">
        <div>
          <div className="eyebrow">{lead.id} · {lead.industry}</div>
          <h1 className="page-title">{lead.company}</h1>
          <div className="lead-sub">
            {lead.contact} · {lead.title}
          </div>
        </div>
        <div className="lead-header-right">
          <StatusPill status={lead.status} />
          <div className="lead-score">
            <span className="lead-score-label">Score</span>
            <span className="lead-score-value">{lead.score}</span>
          </div>
        </div>
      </header>

      <section className="meta-grid">
        <div className="meta-cell">
          <div className="meta-label">Email</div>
          <div className="meta-value">{lead.email}</div>
        </div>
        <div className="meta-cell">
          <div className="meta-label">Location</div>
          <div className="meta-value">{lead.location}</div>
        </div>
        <div className="meta-cell">
          <div className="meta-label">Employees</div>
          <div className="meta-value">{lead.employees}名</div>
        </div>
        <div className="meta-cell">
          <div className="meta-label">Last touch</div>
          <div className="meta-value">{lead.lastTouch}</div>
        </div>
      </section>

      <section className="stats stats--compact">
        <div className="stat">
          <div className="stat-label">Sent</div>
          <div className="stat-value">{sentCount}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Opens</div>
          <div className="stat-value">{openCount}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Replies</div>
          <div className="stat-value">{replyCount}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Engagement</div>
          <div className="stat-value">
            {sentCount === 0 ? '—' : `${Math.round(((openCount + replyCount * 2) / sentCount) * 100)}%`}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Notes</h2>
        </div>
        <p className="notes">{lead.notes}</p>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Activity Timeline</h2>
          <span className="panel-meta">{timeline.length} events</span>
        </div>
        <ul className="timeline">
          {timeline.map((t, i) => (
            <li key={i} className={`tl-item tl-item--${t.type}`}>
              <div className="tl-marker" />
              <div className="tl-body">
                <div className="tl-row">
                  <span className="tl-time">{t.time}</span>
                  <span className={`tl-type tl-type--${t.type}`}>{labelFor(t.type)}</span>
                </div>
                <div className="tl-title">{t.title}</div>
                {t.subject && <div className="tl-subject">Subject: {t.subject}</div>}
                {t.body && <div className="tl-text">{t.body}</div>}
              </div>
            </li>
          ))}
          {timeline.length === 0 && (
            <li className="empty">No activity yet.</li>
          )}
        </ul>
      </section>
    </div>
  )
}

function labelFor(type) {
  switch (type) {
    case 'sent': return 'Email sent'
    case 'open': return 'Opened'
    case 'reply': return 'Reply'
    case 'meeting': return 'Meeting'
    case 'agent': return 'Agent'
    default: return type
  }
}
