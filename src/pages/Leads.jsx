import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { leads } from '../data/mockData.js'

const STATUSES = ['All', 'Sourced', 'Contacted', 'Engaged', 'Replied', 'Meeting']

export default function Leads() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      const matchesQuery =
        !query ||
        l.company.toLowerCase().includes(query.toLowerCase()) ||
        l.contact.toLowerCase().includes(query.toLowerCase()) ||
        l.industry.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === 'All' || l.status === status
      return matchesQuery && matchesStatus
    })
  }, [query, status])

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <div className="eyebrow">Prospects</div>
          <h1 className="page-title">Leads</h1>
        </div>
        <div className="page-meta">{filtered.length} / {leads.length} shown</div>
      </header>

      <div className="toolbar">
        <input
          type="text"
          className="search"
          placeholder="Search company, contact, industry..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips">
          {STATUSES.map((s) => (
            <button
              key={s}
              className={'chip' + (status === s ? ' chip--active' : '')}
              onClick={() => setStatus(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="table">
        <div className="table-head">
          <div>Company</div>
          <div>Contact</div>
          <div>Industry</div>
          <div>Score</div>
          <div>Status</div>
          <div>Last touch</div>
        </div>
        {filtered.map((l) => (
          <Link key={l.id} to={`/leads/${l.id}`} className="table-row">
            <div>
              <div className="t-company">{l.company}</div>
              <div className="t-meta">{l.location} · {l.employees}名</div>
            </div>
            <div>
              <div className="t-contact">{l.contact}</div>
              <div className="t-meta">{l.title}</div>
            </div>
            <div className="t-cell">{l.industry}</div>
            <div className="t-cell">
              <ScoreBar score={l.score} />
            </div>
            <div className="t-cell">
              <StatusPill status={l.status} />
            </div>
            <div className="t-cell t-meta">{l.lastTouch}</div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="empty">No leads match the current filters.</div>
        )}
      </div>
    </div>
  )
}

function ScoreBar({ score }) {
  return (
    <div className="score">
      <div className="score-track">
        <div className="score-fill" style={{ width: `${score}%` }} />
      </div>
      <span className="score-value">{score}</span>
    </div>
  )
}

export function StatusPill({ status }) {
  return <span className={`pill pill--${status.toLowerCase()}`}>{status}</span>
}
