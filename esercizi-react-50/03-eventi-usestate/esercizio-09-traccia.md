# Esercizio 09: Eventi Synthetic

## Spiegazione dell'argomento

### Cos'è un Evento Synthetic
Gli **eventi synthetic** sono **wrapper cross-browser** intorno agli eventi nativi del browser. React crea questi oggetti evento per **normalizzare** le differenze tra browser e fornire un'interfaccia coerente.

```jsx
// Evento nativo del browser
<button onclick="handleClick(event)">Click me</button>

// Evento synthetic di React
<button onClick={handleClick}>Click me</button>
```

### A cosa serve e perché si usa
Gli eventi synthetic servono a:
- **Normalizzare le differenze tra browser**: ogni browser ha implementazioni diverse degli eventi
- **Fornire un'interfaccia coerente**: stessa API per tutti gli eventi in tutti i browser
- **Migliorare le performance**: React usa **event pooling** per riutilizzare gli oggetti evento
- **Prevenire comportamenti inaspettati**: gestione automatica di `preventDefault()` e `stopPropagation()`
- **Supportare il Virtual DOM**: gli eventi sono gestiti al livello del Virtual DOM

Rispetto agli eventi nativi del browser:
- **Cross-browser compatibility**: funziona allo stesso modo su tutti i browser
- **Event pooling**: oggetti evento riutilizzati per performance
- **Transaction batching**: più eventi possono essere processati insieme
- **Sintassi coerente**: naming camelCase (es. `onClick` invece di `onclick`)

### Quando usarlo / Best practice
- **Quando**: Usa sempre gli eventi synthetic di React per gestire eventi DOM
- **Best Practice**:
  - Usa **camelCase** per i nomi degli eventi (es. `onClick`, `onChange`, `onSubmit`)
  - Usa **funzioni** come handler, non stringhe
  - Non usare `return false` per prevenire il comportamento predefinito (usa `e.preventDefault()`)
  - Non salviamo l'oggetto evento asincronamente (potrebbe essere nullificato a causa dell'event pooling)
  - Usa **arrow function** o `.bind()` per passaggi di parametri
  - Mantieni gli handler **puri** (senza effetti collaterali)

## Proprietà degli Eventi Synthetic

Gli oggetti evento synthetic hanno le stesse proprietà degli eventi nativi, con alcune aggiunte:

### Proprietà Comuni
```javascript
// Proprietà principali
event.target        // Elemento che ha triggerato l'evento
event.currentTarget // Elemento che ha il listener (stesso di this in class components)
event.type          // Tipo dell'evento ('click', 'change', ecc.)
event.timeStamp     // Timestamp quando l'evento è stato creato

// Metodi
preventDefault()   // Previene il comportamento predefinito
stopPropagation()  // Ferma la propagazione dell'evento
persist()          // Mantiene l'oggetto evento (per React 16-, non necessario in 17+)

// Coordinata del mouse
clientX, clientY   // Posizione relativo alla finestra visibile
pageX, pageY       // Posizione relativo alla pagina intera
screenX, screenY   // Posizione relativo allo schermo

// Tasti
key                // Tasto premuto (per eventi tastiera)
keyCode            // Codice del tasto (deprecated, usa key)
code              // Codice fisico del tasto
ctrlKey, shiftKey, altKey, metaKey  // Tasti modificatori

// Per input
value              // Valore corrente dell'input (per onChange)
checked            // Stato di checkbox/radio (per onChange)
```

## Gestione Eventi

### 1. Inline Event Handler
```jsx
<button onClick={() => console.log('Clicked!')}>Click me</button>
```

### 2. Metodo come Handler
```jsx
function MyComponent() {
  const handleClick = () => {
    console.log('Clicked!');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}
```

### 3. Con Parametri
```jsx
function MyComponent() {
  const handleClick = (param) => {
    console.log(param);
  };
  
  // Opzione 1: Arrow function
  return <button onClick={() => handleClick('value')}>Click me</button>;
  
  // Opzione 2: .bind()
  return <button onClick={handleClick.bind(null, 'value')}>Click me</button>;
  
  // Opzione 3: Currying
  const handleClick = (param) => () => console.log(param);
  return <button onClick={handleClick('value')}>Click me</button>;
}
```

### 4. Eventi su Input (onChange)
```jsx
function InputComponent() {
  const handleChange = (e) => {
    console.log(e.target.value);
  };
  
  return <input type="text" onChange={handleChange} />;
}
```

### 5. Eventi su Form (onSubmit)
```jsx
function FormComponent() {
  const handleSubmit = (e) => {
    e.preventDefault(); // Previene il reload della pagina
    console.log('Form submitted');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Traccia dell'Esercizio

Crea un componente `EventDemo` che dimostri la gestione di vari tipi di eventi in React.

### Requisiti:
1. Crea un componente `EventDemo` che mostri diversi elementi interattivi
2. Implementa gestione per questi eventi:
   - `onClick`: per un pulsante
   - `onDoubleClick`: per un div
   - `onMouseEnter` / `onMouseLeave`: per un elemento che cambia colore
   - `onChange`: per un input di testo
   - `onSubmit`: per un form
   - `onKeyDown`: per un input che rileva la pressione del tasto Enter
3. Per ogni evento, logga nella console:
   - Il tipo dell'evento
   - Il target dell'evento
   - Eventuali proprietà rilevanti (es. `value` per onChange)
4. Mostra anche una visualizzazione visiva dell'evento (es. contatore di click, testo digitato)

### Suggerimenti:
- Usa `console.log` per debugging
- Usa `e.target.value` per ottenere il valore degli input
- Usa `e.preventDefault()` per prevenire il comportamento predefinito del form
- Usa `e.key` per rilevare quali tasti sono stati premuti

### Domande di riflessione:
1. Perché React usa eventi synthetic invece di eventi nativi?
2. Qual è il problema con l'event pooling e come evitarlo?
3. Perché non si dovrebbe usare `return false` per prevenire il comportamento predefinito?
4. Qual è la differenza tra `e.target` e `e.currentTarget`?
5. Come gestire eventi che devono accedere a `this` in componenti class-based?
