'use client'

export default function AccountCards({ data, loading }) {
  const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n)
  const winRate = data ? ((data.wins / data.total_trades) * 100).toFixed(1) : null

  const cards = [
    {
      label: 'Balance',
      value: data ? fmt(data.balance) : null,
      sub: `Updated ${data ? new Date(data.last_updated).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '—'}`,
      color: '',
    },
    {
      label: 'Total P&L',
      value: data ? fmt(data.total_pnl) : null,
      sub: `${data?.total_trades ?? '—'} total trades`,
      color: data?.total_pnl >= 0 ? 'green' : 'red',
    },
    {
      label: 'Win Rate',
      value: data ? `${winRate}%` : null,
      sub: `${data?.wins ?? '—'} W / ${data?.losses ?? '—'} L`,
      color: winRate >= 50 ? 'green' : 'red',
    },
  ]

  return (
    <div className="account-grid">
      {cards.map((c, i) => (
        <div key={i} className="glass account-card fade-in" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="card-label">{c.label}</div>
          {loading || !data ? (
            <div className="skeleton" style={{ width: '70%', marginTop: 8 }} />
          ) : (
            <div className={`card-value ${c.color}`}>{c.value}</div>
          )}
          <div className="card-sub">{loading ? '' : c.sub}</div>
        </div>
      ))}
    </div>
  )
}
