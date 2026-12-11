# Esercizio 11: useState con Oggetti

## Spiegazione dell'argomento

### Cos'è useState con Oggetti
Quando si usa `useState` con **oggetti**, il valore dello stato è un oggetto JavaScript. Questo permetter di gestire **stato complesso** con più proprietà correlate.

```jsx
import { useState } from 'react';

function UserProfile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 30,
    email: 'john@example.com'
  });
  
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}
```

### A cosa serve e perché si usa
`useState` con oggetti serve a:
- **Raggruppare proprietà correlate** in un'unica entità
- **Gestire stato complesso** con più valori interconnessi
- **Mantenere la coerenza** tra proprietà correlate
- **Ridurre il numero di hook** usati nel componente
- **Favorire l'organizzazione** del codice

Rispetto all'uso di useState separati per ogni proprietà:
- **Meno variabili**: un solo useState invece di tanti
- **Transazioni atomiche**: tutte le proprietà vengono aggiornate insieme
- **Coerenza**: più facile mantenere la coerenza tra proprietà correlate
- **Destrutturazione**: facile estrarre le proprietà per l'uso

Rispetto a useState con stato piatto:
- **Maggiore complessità**: aggiornamenti richiedono attenzione all'immutabilità
- **Performance**: aggiornare una proprietà causa re-render con tutte le proprietà

### Quando usarlo / Best practice
- **Quando**: Usa useState con oggetti quando hai proprietà **logicamente correlate** che dovrebbero essere aggiornate insieme
- **Best Practice**:
  - **Immutabilità**: non modificare mai direttamente l'oggetto (sempre creare una nuova copia)
  - **Spread operator**: usa `{ ...prevState }` per copiare le proprietà esistenti
  - **Aggiornamenti parziali**: aggiorna solo le proprietà che cambiano
  - **Destrutturazione**: estrai le proprietà per renderizzare
  - **Nomi descrittivi**: usa nomi chiari per lo stato e le sue proprietà
  - **Normalizzazione**: considera di normalizzare lo stato per applicazioni complesse
  - **Non esagerare**: se le proprietà non sono correlate, usa useState separati

## Immutabilità degli Oggetti

**IMPORTANTE**: In React, **lo stato deve essere sempre trattato come immutabile**. Questo significa che non devi **mai** modificare direttamente l'oggetto stato.

```jsx
// ❌ SBAGLIATO - Modifica diretta dell'oggetto
function UserProfile() {
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  const updateName = () => {
    user.name = 'Jane'; // NON FARE! Non triggera re-render
    setUser(user);     // Stesso oggetto, React non rileva il cambiamento
  };
  
  return <button onClick={updateName}>Update Name</button>;
}
```

```jsx
// ✅ CORRETTO - Creazione nuova copia dell'oggetto
function UserProfile() {
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  const updateName = () => {
    setUser(prevUser => ({
      ...prevUser,   // Copia tutte le proprietà esistenti
      name: 'Jane'   // Sovrascrive solo la proprietà che cambia
    }));
  };
  
  return <button onClick={updateName}>Update Name</button>;
}
```

## Pattern di Aggiornamento

### 1. Aggiornamento Singola Proprietà
```jsx
setUser(prev => ({ ...prev, name: 'New Name' }));
```

### 2. Aggiornamento Multipla Proprietà
```jsx
setUser(prev => ({
  ...prev,
  name: 'New Name',
  age: 35
}));
```

### 3. Aggiornamento Condizionale
```jsx
setUser(prev => ({
  ...prev,
  isActive: !prev.isActive
}));
```

### 4. Aggiornamento con Logica Complessa
```jsx
setUser(prev => {
  const newAge = prev.age + 1;
  return {
    ...prev,
    age: newAge,
    lastUpdated: new Date().toISOString()
  };
});
```

## Traccia dell'Esercizio

Crea un componente `UserProfile` che gestisca le informazioni di un profilo utente usando `useState` con un oggetto.

### Requisiti:
1. Crea un componente `UserProfile` che gestisca lo stato di un utente con queste proprietà:
   - `name` (stringa)
   - `age` (numero)
   - `email` (stringa)
   - `isActive` (booleano)
   - `role` (stringa, valori possibili: 'user', 'admin', 'editor')
   - `lastUpdated` (stringa, data/ora dell'ultimo aggiornamento)
2. Visualizza tutte le informazioni dell'utente in un form
3. Implementa funzionalità per:
   - Modificare il nome (input testuale)
   - Modificare l'età (input numerico)
   - Modificare l'email (input testuale)
   - Togglare lo stato `isActive` (checkbox)
   - Cambiare il ruolo (select dropdown)
   - Aggiornare `lastUpdated` ogni volta che una proprietà cambia
4. Mostra un messaggio di conferma quando una proprietà viene aggiornata
5. Usa **solo un useState** per tutte le proprietà

### Suggerimenti:
- Usa lo spread operator per mantenere l'immutabilità
- Usa la forma funzionale per tutti gli aggiornamenti
- Aggiorna `lastUpdated` automaticamente in ogni cambio
- Usa la destrutturazione per estrarre le proprietà per il render

### Esempio di struttura:
```jsx
function UserProfile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 30,
    email: 'john@example.com',
    isActive: true,
    role: 'user',
    lastUpdated: new Date().toISOString()
  });
  
  const updateName = (e) => {
    setUser(prev => ({
      ...prev,
      name: e.target.value,
      lastUpdated: new Date().toISOString()
    }));
  };
  
  return (
    <div>
      <label>Name: <input value={user.name} onChange={updateName} /></label>
      {/* ... altri input ... */}
    </div>
  );
}
```

### Domande di riflessione:
1. Perché è importante mantenere l'immutabilità quando si lavora con oggetti come stato?
2. Qual è il problema con l'aggiornamento diretto delle proprietà di un oggetto stato?
3. Come gestire aggiornamenti complessi che coinvolgono più proprietà contemporaneamente?
4. Quando è meglio usare useState separati invece di un singolo oggetto?
5. Come gestire form complessi con useState e oggetti?
