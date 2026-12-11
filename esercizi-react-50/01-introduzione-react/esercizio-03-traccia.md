# Esercizio 03: JSX Approfondito

## Spiegazione dell'argomento

### Cos'è JSX
**JSX** (JavaScript XML) è un'estensione sintattica per JavaScript che permette di scrivere codice che assomiglia a HTML all'interno del codice JavaScript. È la sintassi principale usata in React per definire la struttura dell'interfaccia utente.

```jsx
// Con JSX
const element = <h1 className="title">Hello, JSX!</h1>;

// Senza JSX (usando React.createElement)
const element = React.createElement('h1', { className: 'title' }, 'Hello, JSX!');
```

### A cosa serve e perché si usa
JSX serve a:
- **Rendere il codice più leggibile**: la struttura dell'UI è immediatamente visibile
- **Mantenere la logica e la presentazione vicine**: il markup è accanto alla logica che lo genera
- **Prevenire errori di stringhe HTML**: JSX viene validato dal transpiler
- **Permettere espressioni JavaScript**: puoi incorporare variabili, funzioni e logica direttamente

Rispetto a HTML tradizionale, JSX:
- È **espressione JavaScript** (non stringa HTML)
- Permette **interpolazione di variabili** con `{}`
- Usa **className** invece di `class` (perché `class` è una parola riservata in JavaScript)
- Usa **for htmlFor** invece di `for` (perché `for` è una parola riservata)

### Quando usarlo / Best practice
- **Quando**: Usa JSX per tutti i componenti React
- **Best Practice**:
  - Usa `className` per le classi CSS
  - Usa `htmlFor` per l'attributo `for` delle label
  - Usa `{}` per incorporare espressioni JavaScript
  - Usa l'estensione `.jsx` o `.js` per i file React
  - Formatta correttamente il JSX con indentazione coerente

## Espressioni JavaScript in JSX

In JSX, puoi incorporare **qualsiasi espressione JavaScript** usando le **graffe `{}`**:

```jsx
function Greeting({ name, age }) {
  const isAdult = age >= 18;
  
  return (
    <div>
      {/* Stringa */}
      <p>Hello, {name}!</p>
      
      {/* Numero */}
      <p>Age: {age}</p>
      
      {/* Espressione booleana */}
      <p>Status: {isAdult ? 'Adult' : 'Minor'}</p>
      
      {/* Chiamata a funzione */}
      <p>Greeting: {getGreeting(name)}</p>
      
      {/* Operatore ternario */}
      <p>{isAdult ? 'You can vote!' : 'You cannot vote yet.'}</p>
    </div>
  );
}
```

## Attributi in JSX

Gli attributi in JSX funzionano come in HTML, ma con alcune differenze:

```jsx
// Attributi stringa (usa virgolette)
<div className="container">Content</div>

// Attributi dinamici (usa graffe)
<div className={myClass}>Content</div>

// Attributi booleani
<input type="checkbox" checked={isChecked} />

// Attributi numerici
<input type="text" maxLength={10} />

// Stili inline (oggetto)
<div style={{ color: 'red', backgroundColor: 'blue' }}>Content</div>

// Event handlers (camelCase)
<button onClick={handleClick}>Click me</button>
```

## Traccia dell'Esercizio

Crea un componente `UserCard` che visualizzi le informazioni di un utente usando JSX avanzato.

### Requisiti:
1. Crea un componente funzionale `UserCard` che accetta un oggetto `user` come prop
2. L'oggetto `user` ha le seguenti proprietà:
   - `name` (stringa)
   - `age` (numero)
   - `email` (stringa)
   - `isPremium` (booleano)
   - `bio` (stringa)
   - `joinDate` (stringa, formato: "YYYY-MM-DD")
3. Visualizza tutte le informazioni dell'utente in un card
4. Usa espressioni JavaScript in JSX per:
   - Mostrare l'età e calcolare se l'utente è maggiorenne
   - Mostrare un badge "Premium" se `isPremium` è true
   - Mostrare la data di iscrizione in formato leggibile
   - Applicare una classe CSS dinamica in base a `isPremium`

### Suggerimenti:
- Usa `{}` per incorporare espressioni JavaScript
- Usa `className` per le classi CSS
- Usa l'operatore ternario per condizione di visualizzazione
- Puoi usare `new Date()` per formattare la data

### Esempio di struttura:
```jsx
function UserCard({ user }) {
  return (
    <div className={`user-card ${user.isPremium ? 'premium' : ''}`}>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      {/* ... altre informazioni ... */}
      {user.isPremium && <span className="badge">Premium</span>}
    </div>
  );
}
```

### Domande di riflessione:
1. Perché JSX usa `className` invece di `class`?
2. Qual è la differenza tra `{expression}` e `"string"` in JSX?
3. Come gestire efficiently più condizioni in JSX senza ripetere codice?
