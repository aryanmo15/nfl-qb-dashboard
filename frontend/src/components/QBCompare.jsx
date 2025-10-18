import React, { useState, useEffect } from 'react'

export default function QBCompare({ apiBase }) {
  const [names, setNames] = useState('Patrick Mahomes, Josh Allen')
  const [thirdDown, setThirdDown] = useState(null)
  const [blitz, setBlitz] = useState(null)
  const [rows, setRows] = useState([])

  useEffect(() => {
    const params = new URLSearchParams()
    if (names) params.set('names', names)
    if (thirdDown !== null) params.set('third_down', thirdDown)
    if (blitz !== null) params.set('blitz', blitz)
    const url = `${apiBase}/api/qb/compare?${params.toString()}`
    fetch(url).then(r => r.json()).then(setRows)
  }, [names, thirdDown, blitz, apiBase])

  return (
    <div>
      <h2>Compare QBs</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
        <input
          type='text'
          value={names}
          onChange={e => setNames(e.target.value)}
          placeholder='Comma separated QB names'
          style={{ flex: 1, minWidth: 280 }}
        />
        <select value={thirdDown === null ? '' : String(thirdDown)} onChange={e => setThirdDown(e.target.value === '' ? null : e.target.value === 'true')}>
          <option value=''>All downs</option>
          <option value='true'>Third down only</option>
          <option value='false'>Exclude third down</option>
        </select>
        <select value={blitz === null ? '' : String(blitz)} onChange={e => setBlitz(e.target.value === '' ? null : e.target.value === 'true')}>
          <option value=''>All pressures</option>
          <option value='true'>Pressured plays only</option>
          <option value='false'>No pressure</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        {rows.map((r) => (
          <div key={r.passer} style={card}>
            <h3 style={{ margin: 0 }}>{r.passer}</h3>
            <ul style={{ marginTop: 8, paddingLeft: 18 }}>
              <li>Attempts: {r.attempts}</li>
              <li>Completions: {r.completions}</li>
              <li>EPA per play: {r.epa_per_play ?? '—'}</li>
              <li>Press. adj. Comp: {r.pressure_adj_comp_rate != null ? r.pressure_adj_comp_rate.toFixed(2) + '%' : '—'}</li>
              <li>Sacks: {r.sacks}, INT: {r.interceptions}, TD: {r.tds}</li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

const card = {
  border: '1px solid #eee',
  borderRadius: 12,
  padding: 12,
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
}
