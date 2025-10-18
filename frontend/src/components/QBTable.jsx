import React from 'react'

export default function QBTable({ rows }) {
  return (
    <div>
      <h2>Quarterback leaderboard</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={th}>QB</th>
            <th style={th}>Att</th>
            <th style={th}>Comp</th>
            <th style={th}>Sacks</th>
            <th style={th}>INT</th>
            <th style={th}>TD</th>
            <th style={th}>EPA/play</th>
            <th style={th}>Press. adj. Comp %</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.passer}>
              <td style={td}>{r.passer}</td>
              <td style={td}>{r.attempts}</td>
              <td style={td}>{r.completions}</td>
              <td style={td}>{r.sacks}</td>
              <td style={td}>{r.interceptions}</td>
              <td style={td}>{r.tds}</td>
              <td style={td}>{r.epa_per_play ?? '—'}</td>
              <td style={td}>{r.pressure_adj_comp_rate != null ? r.pressure_adj_comp_rate.toFixed(2) + '%' : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const th = {
  textAlign: 'left',
  borderBottom: '1px solid #ddd',
  padding: '8px'
}
const td = {
  borderBottom: '1px solid #f0f0f0',
  padding: '8px'
}
