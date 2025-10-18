import React, { useEffect, useState } from 'react'
import QBTable from './components/QBTable'
import QBCompare from './components/QBCompare'

const API = 'http://localhost:8000'

export default function App() {
  const [thirdDown, setThirdDown] = useState(null)
  const [blitz, setBlitz] = useState(null)
  const [data, setData] = useState([])

  useEffect(() => {
    const params = new URLSearchParams()
    if (thirdDown !== null) params.set('third_down', thirdDown)
    if (blitz !== null) params.set('blitz', blitz)
    const url = `${API}/api/qb?${params.toString()}`
    fetch(url).then(r => r.json()).then(setData)
  }, [thirdDown, blitz])

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24, maxWidth: 1100, margin: '0 auto' }}>
      <h1>NFL QB Dashboard</h1>
      <p>Filters</p>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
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
      <QBTable rows={data} />
      <hr />
      <QBCompare apiBase={API} />
    </div>
  )
}
