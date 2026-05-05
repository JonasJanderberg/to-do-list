# To-Do liste i React — Øvingsoppgave

## Mål

I denne øvingen skal du lage en fungerende to-do liste i React. Etter at du er ferdig med hoveddelen, finnes det 3 tilleggsoppgaver du kan jobbe videre med. Velg den/de du synes er mest interessante.

**Tid:** ca. 90 minutter
**Hva du lærer:** `useState`, komponenter, hendelser (`onClick`, `onChange`), lister med `.map()`.

---

## Innlevering

Når du er ferdig med oppgaven (helst også med én eller flere tilleggsoppgaver):

1. Last opp prosjektet til **GitHub** som et eget repo.
2. Lever **lenken til repoet** på **Teams**.

> Tips: Hvis du ikke har gjort dette før, kan du lage et nytt repo på github.com og kjøre `git init`, `git add .`, `git commit -m "første versjon"`, `git remote add origin <lenke>` og `git push -u origin main` i prosjektmappa.

---

## Før du starter

Du bør ha:

- Node.js installert (sjekk i terminalen: skriv `node -v` og trykk Enter)
- En kodeeditor (VS Code anbefales)
- Grunnleggende kjennskap til HTML, CSS og JavaScript

---

## Steg 1 — Sett opp prosjektet (5 min)

Åpne terminalen og naviger til mappen der du vil lage prosjektet.

**Kjør denne kommandoen i terminalen (det tar 1-3 minutter):**

    npx create-react-app todo-app

Når kommandoen er ferdig, går du inn i prosjektmappa og starter utviklingsserveren.

**Kjør disse to kommandoene én av gangen:**

    cd todo-app
    npm start

Nettleseren skal nå åpne seg automatisk på `http://localhost:3000`. Du skal se React sin standard velkomstside med en spinnende logo.

**Hva gjorde vi?**

- `npx create-react-app todo-app` lager et nytt React-prosjekt med navnet "todo-app". Den setter opp alt vi trenger automatisk.
- `npm start` starter en lokal utviklingsserver som viser appen i nettleseren.

> La denne terminalen være åpen mens du jobber. Den oppdaterer siden automatisk når du lagrer.

---

## Steg 2 — Bli kjent med filstrukturen (3 min)

Åpne mappen `todo-app` i editoren. De viktigste filene er:

| Fil | Hva den gjør |
|-----|--------------|
| `public/index.html` | Hoved-HTML-fila. Du trenger sjelden å endre denne. |
| `src/index.js` | Startpunktet for React. Sier "rendre App-komponenten inn i HTML". |
| `src/App.js` | **Her skal du jobbe.** Dette er hovedkomponenten. |
| `src/App.css` | Stilark for App-komponenten. |
| `src/index.css` | Globale stiler. |

---

## Steg 3 — Tøm App.js (2 min)

Åpne `src/App.js`. Slett alt som står der.

**Lim inn denne koden i src/App.js (dette skal være hele innholdet i fila):**

    import { useState } from 'react'
    import './App.css'

    function App() {
      return (
        <div>
          <h1>Min to-do liste</h1>
        </div>
      )
    }

    export default App

Lagre fila. Nettleseren bør nå vise overskriften "Min to-do liste".

**Hva er dette?**

- `import { useState } from 'react'` — henter inn en funksjon vi trenger for å lagre data.
- `function App() { ... }` — selve komponenten. En komponent er bare en funksjon som returnerer HTML-lignende kode (kalt JSX).
- `export default App` — gjør komponenten tilgjengelig for andre filer.

---

## Steg 4 — Lag input-felt (10 min)

Vi trenger et tekstfelt der brukeren kan skrive en oppgave. For å huske hva som skrives, bruker vi `useState`.

**Erstatt hele innholdet i src/App.js med dette:**

    import { useState } from 'react'
    import './App.css'

    function App() {
      const [tekst, setTekst] = useState('')

      return (
        <div>
          <h1>Min to-do liste</h1>
          <input
            type="text"
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            placeholder="Skriv en oppgave..."
          />
          <p>Du skriver: {tekst}</p>
        </div>
      )
    }

    export default App

Test det: Skriv noe i feltet. Du skal se teksten oppdatere seg under.

**Hva skjer her?**

- `const [tekst, setTekst] = useState('')` — vi lager en *state*-variabel kalt `tekst` som starter som tom streng. `setTekst` er funksjonen vi bruker for å oppdatere den.
- `value={tekst}` — viser innholdet av `tekst` i input-feltet.
- `onChange={(e) => setTekst(e.target.value)}` — hver gang brukeren skriver, oppdaterer vi `tekst`.
- `{tekst}` inne i JSX — krøllparenteser betyr "her kommer JavaScript".

> Når du er trygg på at det funker, kan du slette linja `<p>Du skriver: {tekst}</p>`. Den var bare for å teste.

---

## Steg 5 — Liste med oppgaver (15 min)

Nå skal vi lagre flere oppgaver i en liste. Vi trenger en ny state for selve listen.

**Erstatt hele innholdet i src/App.js med dette:**

    import { useState } from 'react'
    import './App.css'

    function App() {
      const [tekst, setTekst] = useState('')
      const [oppgaver, setOppgaver] = useState([])

      function leggTil() {
        if (tekst.trim() === '') return
        const nyOppgave = {
          id: Date.now(),
          tekst: tekst
        }
        setOppgaver([...oppgaver, nyOppgave])
        setTekst('')
      }

      return (
        <div>
          <h1>Min to-do liste</h1>
          <input
            type="text"
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            placeholder="Skriv en oppgave..."
          />
          <button onClick={leggTil}>Legg til</button>

          <ul>
            {oppgaver.map(oppgave => (
              <li key={oppgave.id}>
                {oppgave.tekst}
              </li>
            ))}
          </ul>
        </div>
      )
    }

    export default App

Test det: Skriv en oppgave, trykk "Legg til". Den skal dukke opp i listen. Skriv en til. Begge skal være der.

**Forklaring av de viktigste delene:**

- `const [oppgaver, setOppgaver] = useState([])` — listen starter tom (`[]`).
- `leggTil()` — funksjonen som kjører når du trykker knappen:
  - `if (tekst.trim() === '') return` — ikke legg til tomme oppgaver.
  - `Date.now()` — gir et unikt nummer (millisekunder siden 1970). Brukes som ID.
  - `[...oppgaver, nyOppgave]` — lager en *ny* liste med alt det gamle pluss det nye. **Aldri** endre `oppgaver` direkte!
  - `setTekst('')` — tøm input-feltet etter å ha lagt til.
- `oppgaver.map(...)` — går gjennom listen og lager ett `<li>` per oppgave.
- `key={oppgave.id}` — React krever at hvert element i en liste har en unik `key`.

---

## Steg 6 — Slett-knapp (10 min)

Vi vil kunne fjerne oppgaver.

**Legg til denne funksjonen i src/App.js, rett under `leggTil()`-funksjonen:**

    function slett(id) {
      setOppgaver(oppgaver.filter(o => o.id !== id))
    }

**Finn `<li>`-elementet og endre det slik at det får en slett-knapp. Gammel kode:**

    <li key={oppgave.id}>
      {oppgave.tekst}
    </li>

**Ny kode (erstatt det gamle `<li>`-elementet med dette):**

    <li key={oppgave.id}>
      {oppgave.tekst}
      <button onClick={() => slett(oppgave.id)}>Slett</button>
    </li>

**Hva skjer?**

- `oppgaver.filter(o => o.id !== id)` — lager en ny liste der oppgaven med matchende id er fjernet.
- `onClick={() => slett(oppgave.id)}` — vi pakker kallet i en pilfunksjon. Hvis vi skrev `onClick={slett(oppgave.id)}` ville det kjøre med en gang siden ble lastet, ikke når vi klikker.

---

## Steg 7 — Litt styling (5 min)

Åpne `src/App.css` og slett alt som står der.

**Lim inn denne CSS-koden i src/App.css:**

    .app {
      background: white;
      padding: 24px;
      border-radius: 8px;
      width: 400px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin: 40px auto;
    }

    h1 {
      margin-top: 0;
    }

    input {
      padding: 8px;
      width: 60%;
      margin-right: 8px;
    }

    button {
      padding: 8px 12px;
      cursor: pointer;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px;
      border-bottom: 1px solid #eee;
    }

For at CSS-en skal virke må vi gi `<div>`-en i App-komponenten en CSS-klasse. **Endre den ytre `<div>` i App-funksjonen til:**

    <div className="app">

(Merk: i React skriver vi `className`, ikke `class`.)

Til slutt åpner du `src/index.css`. Slett alt som står der, og lim inn:

    body {
      margin: 0;
      font-family: sans-serif;
      background: #f4f4f4;
    }

Lagre. Nå skal det se litt penere ut.

> Du kan gjerne endre farger, skrifttyper og størrelser etter eget ønske.

---

## Hovedoppgaven er ferdig

Du har nå en fungerende to-do liste! Sjekk at:

- [ ] Du kan legge til oppgaver
- [ ] Tomme oppgaver blir ikke lagt til
- [ ] Du kan slette oppgaver
- [ ] Listen har enkel styling

**Vis det til læreren før du går videre til tilleggsoppgavene.**

---

# Tilleggsoppgaver

Velg én eller flere. De er sortert fra lettest til vanskeligst. Du må selv finne ut hvor i koden du skal sette inn ting — det er en del av oppgaven.

---

## Tilleggsoppgave 1 — Marker som ferdig (lett)

**Mål:** Brukeren skal kunne trykke på en oppgave for å markere den som ferdig. Ferdige oppgaver skal vises med overstrøken tekst.

**Hint:**

1. Hver oppgave i `oppgaver`-listen trenger et nytt felt: `ferdig: false`. Legg det til i `nyOppgave`-objektet i `leggTil()`-funksjonen.
2. Lag en funksjon `toggleFerdig(id)` som finner riktig oppgave og snur `ferdig` fra `true` til `false` (eller motsatt).
3. Bruk `oppgaver.map(...)` inni funksjonen for å lage en ny liste med den ene oppgaven oppdatert.
4. Legg `onClick={() => toggleFerdig(oppgave.id)}` på selve teksten (kanskje pakk den i en `<span>`).
5. Bruk en betinget stil. Skriv dette på det elementet du vil overstryke:

       style={{ textDecoration: oppgave.ferdig ? 'line-through' : 'none' }}

**Bonus:** Endre fargen på ferdige oppgaver også.

---

## Tilleggsoppgave 2 — Teller (lett-medium)

**Mål:** Vis hvor mange oppgaver som er igjen (ikke ferdige). For eksempel: "Du har 3 oppgaver igjen."

**Hint:**

1. Du trenger ikke en ny `useState` for dette. Du kan regne det ut direkte fra `oppgaver`.
2. Bruk `.filter()` for å finne oppgavene som ikke er ferdige, og `.length` for å telle dem.
3. Plasser tellingen et fornuftig sted i JSX-en.

**En linje du kan bruke (legg den inne i App-funksjonen, før `return`):**

    const antallIgjen = oppgaver.filter(o => !o.ferdig).length

**Bonus:** Vis også totalt antall oppgaver, f.eks. "3 av 7 igjen".

---

## Tilleggsoppgave 3 — Filtrering (medium-vanskelig)

**Mål:** Legg til tre knapper: **Alle**, **Aktive**, **Ferdige**. Når brukeren klikker på en, skal listen vise bare de oppgavene.

**Hint:**

1. Lag en ny state øverst i App-funksjonen:

       const [filter, setFilter] = useState('alle')

2. Lag tre knapper et sted i JSX-en. Hver knapp skal sette filteret til en verdi:

       <button onClick={() => setFilter('alle')}>Alle</button>
       <button onClick={() => setFilter('aktive')}>Aktive</button>
       <button onClick={() => setFilter('ferdige')}>Ferdige</button>

3. Før du gjør `.map()`, lag en ny variabel `synligeOppgaver` som inneholder den filtrerte listen.
4. Bruk en `if/else if` eller `switch` for å bestemme hva `synligeOppgaver` skal være, basert på verdien til `filter`.
5. Endre `oppgaver.map(...)` til `synligeOppgaver.map(...)`.

**Bonus:** Marker hvilken filterknapp som er aktiv (f.eks. med en annen bakgrunnsfarge).

---
  
# Hjelp og feilsøking

**"Cannot read properties of undefined"** — du prøver å lese et felt på et objekt som ikke finnes. Sjekk at oppgavene dine har de feltene du forventer.

**"Each child in a list should have a unique key prop"** — du har glemt `key={...}` på `<li>`-elementet i `.map()`.

**Endringene mine vises ikke** — sjekk at terminalen som kjører `npm start` fortsatt er åpen og ikke har feilmeldinger. Sjekk også at du har lagret fila.

**Knappen min gjør ingenting** — sjekk at du har skrevet `onClick={funksjon}` (uten parenteser) eller `onClick={() => funksjon(arg)}`. Hvis du skriver `onClick={funksjon()}` kjører den én gang og slutter å fungere.

**Listen oppdaterer seg ikke** — du har sannsynligvis endret listen direkte i stedet for å lage en ny. Bruk `[...oppgaver, ny]` eller `.filter()` / `.map()` som lager nye lister.

---

# Når du er ferdig

1. Lukk terminalen med `Ctrl+C`.
2. Last opp prosjektet til GitHub og lever repo-lenken på Teams (se *Innlevering* øverst i dokumentet).
3. Vis frem til læreren eller en medelev.
4. Tenk gjennom: hva var vanskeligst? Hva forsto du best?

Lykke til!
