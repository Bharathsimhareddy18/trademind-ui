'use client'

export default function TradesTable({ trades, loading }) {
  const fmt = (n) => n == null ? '—' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n)
  const fmtTime = (ts) => new Date(ts).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

  return (
    <div className="trades-section fade-in" style={{ animationDelay: '200ms' }}>
      <div className="section-title">Recent Trades</div>
      <div className="glass trades-wrapper">
        {loading ? (
          <div className="empty-state">Loading trades...</div>
        ) : !trades?.length ? (
          <div className="empty-state">No trades yet</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Symbol</th>
                <th>Kind</th>
                <th>Action</th>
                <th>Entry</th>
                <th>Exit</th>
                <th>P&L</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((t, i) => (
                <tr key={i}>
                  <td>{fmtTime(t.timestamp)}</td>
                  <td style={{ fontWeight: 700, color: '#f0f0f0' }}>{t.symbol}</td>
                  <td>
                    <span className={`kind-badge kind-${t.kind?.toLowerCase()}`}>
                      {t.kind}
                    </span>
                  </td>
                  <td style={{ color: 'rgba(255,255,255,0.6)' }}>{t.action}</td>
                  <td>{fmt(t.entry_price)}</td>
                  <td>{fmt(t.exit_price)}</td>
                  <td className={t.pnl >= 0 ? 'green' : 'red'} style={{ fontWeight: 700 }}>
                    {t.pnl != null ? (t.pnl >= 0 ? '+' : '') + fmt(t.pnl) : '—'}
                  </td>
                  <td style={{ color: 'rgba(255,255,255,0.5)' }}>{fmt(t.amount_spent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
