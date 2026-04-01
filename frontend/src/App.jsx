import { useState } from 'react'
import './App.css'

const OPS = [
  { label: '+', endpoint: 'add' },
  { label: '−', endpoint: 'subtract' },
  { label: '×', endpoint: 'multiply' },
  { label: '÷', endpoint: 'divide' },
]

export default function App() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState(OPS[0])
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function calculate() {
    setError('')
    setResult(null)
    const numA = parseFloat(a)
    const numB = parseFloat(b)
    if (isNaN(numA) || isNaN(numB)) {
      setError('Please enter valid numbers.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/${op.endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: numA, b: numB }),
      })
      const data = await res.json()
      if (data.error) setError(data.error)
      else setResult(data.result)
    } catch {
      setError('Server error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h1 className="title">Calculator</h1>

      <div className="ops">
        {OPS.map(o => (
          <button
            key={o.endpoint}
            className={`op-btn ${op.endpoint === o.endpoint ? 'active' : ''}`}
            onClick={() => { setOp(o); setResult(null); setError('') }}
          >{o.label}</button>
        ))}
      </div>

      <div className="inputs">
        <input
          type="number"
          placeholder="Number A"
          value={a}
          onChange={e => setA(e.target.value)}
        />
        <span className="op-symbol">{op.label}</span>
        <input
          type="number"
          placeholder="Number B"
          value={b}
          onChange={e => setB(e.target.value)}
        />
      </div>

      <button className="calc-btn" onClick={calculate} disabled={loading}>
        {loading ? 'Calculating…' : '= Calculate'}
      </button>

      {result !== null && (
        <div className="result">Result: <strong>{result}</strong></div>
      )}
      {error && <div className="error">{error}</div>}
    </div>
  )
}
