# Esercizio 06: Destrutturazione Props

## Spiegazione dell'argomento

### Cos'è la Destrutturazione Props
La **destrutturazione** è una feature di JavaScript (ES6) che permette di **estrarre valori da un oggetto** e assegnarli a variabili con lo stesso nome. In React, viene comunemente usata per estrarre le props in variabili separate.

```jsx
// Senza destrutturazione
function UserCard(props) {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

// Con destrutturazione
function UserCard({ name, age }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}
```

### A cosa serve e perché si usa
La destrutturazione props serve a:
- **Rendere il codice più leggibile**: accesso diretto alle props senza `props.`
- **Ridurre la verbosità**: meno codice boilerplate
- **Facilitare la manutenzione**: è immediato vedere quali props il componente si aspetta
- **Prevenire errori**: se provi ad accedere a una prop che non esiste, otterrai `undefined` invece di un errore

Rispetto all'accesso tramite `props.object`:
- **Più conciso**: meno caratteri da digitare
- **Più chiaro**: il nome della variabile indica direttamente cosa contiene
- **Più sicuro**: puoi fornire valori predefiniti direttamente nella destrutturazione

### Quando usarlo / Best practice
- **Quando**: Usa sempre la destrutturazione per le props dei componenti
- **Best Practice**:
  - Destruttura le props **all'inizio della funzione**
  - Usa valori predefiniti per props opzionali
  - Destruttura solo le props che usi effettivamente
  - Mantieni l'ordine delle props coerente con la documentazione
  - Per molti props, considera di raggrupparli in un oggetto

## Destrutturazione con Valori Predefiniti

Puoi fornire **valori predefiniti** direttamente nella destrutturazione:

```jsx
function UserCard({ name, age = 25, isActive = false }) {
  // name è obbligatorio, age default 25, isActive default false
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}
```

## Destrutturazione Annidata

Se le props sono oggetti annidati, puoi destrutturare anche i livelli interni:

```jsx
function AddressCard({ user: { name, address: { street, city } } }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Street: {street}</p>
      <p>City: {city}</p>
    </div>
  );
}
```

## Traccia dell'Esercizio

Crea un componente `ProfileCard` che visualizzi le informazioni di un profilo utente usando la destrutturazione props avanzata.

### Requisiti:
1. Crea un componente `ProfileCard` che riceva un oggetto `user` come prop
2. L'oggetto `user` ha questa struttura:
   ```js
   {
     id: 1,
     name: "John Doe",
     age: 30,
     email: "john@example.com",
     address: {
       street: "123 Main St",
       city: "New York",
       country: "USA"
     },
     preferences: {
       theme: "dark",
       notifications: true,
       newsletter: false
     }
   }
   ```
3. Usa la **destrutturazione** per estrarre:
   - `name`, `age`, `email` direttamente dall'oggetto user
   - `street`, `city`, `country` dall'oggetto `address` annidato
   - `theme` e `notifications` dall'oggetto `preferences` annidato
4. Fornisci valori predefiniti per:
   - `age`: 18
   - `preferences.theme`: "light"
   - `preferences.notifications`: false
5. Visualizza tutte le informazioni in un card ben formattato

### Suggerimenti:
- Usa la destrutturazione nel parametro della funzione
- Usa la destrutturazione annidata per `address` e `preferences`
- Fornisci valori predefiniti direttamente nella destrutturazione
- Formatta il codice in modo leggibile

### Domande di riflessione:
1. Qual è il vantaggio di usare valori predefiniti nella destrutturazione?
2. Come gestire la destrutturazione quando una prop potrebbe essere undefined?
3. Quando è meglio NON usare la destrutturazione?
4. Come funziona la destrutturazione annidata con valori predefiniti?
