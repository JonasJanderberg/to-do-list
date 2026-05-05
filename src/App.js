import { useState } from 'react'
import './App.css'

function App() {
  const [tekst, setTekst] = useState('')
  const [oppgaver, setOppgaver] = useState([])
  const [filter, setFilter] = useState('alle')

  function leggTil() {
    if (tekst.trim() === '') return

    const nyOppgave = {
      id: Date.now(),
      tekst: tekst,
      ferdig: false
    }

    setOppgaver([...oppgaver, nyOppgave])
    setTekst('')
  }

  function slett(id) {
    setOppgaver(oppgaver.filter(o => o.id !== id))
  }

  // Teller hvor mange som IKKE er ferdige
  const antallIgjen = oppgaver.filter(o => !o.ferdig).length

  let synligeOppgaver = oppgaver

if (filter === 'aktive') {
  synligeOppgaver = oppgaver.filter(o => !o.ferdig)
} else if (filter === 'ferdige') {
  synligeOppgaver = oppgaver.filter(o => o.ferdig)
}

  return (
    <div className="app">
      <h1>Min to-do liste</h1>

      <div>
  <button onClick={() => setFilter('alle')}>Alle</button>
  <button onClick={() => setFilter('aktive')}>Aktive</button>
  <button onClick={() => setFilter('ferdige')}>Ferdige</button>
      </div>

      <p>Du har {antallIgjen} oppgaver igjen.</p>

      <input
        type="text"
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        placeholder="Skriv en oppgave..."
      />

      <button onClick={leggTil}>Legg til</button>

      <ul>
        {synligeOppgaver.map(oppgave => (
          <li key={oppgave.id}>
            {oppgave.tekst}
            <button onClick={() => slett(oppgave.id)}>Slett</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
