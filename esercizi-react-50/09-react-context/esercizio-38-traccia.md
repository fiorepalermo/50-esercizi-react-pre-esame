# Esercizio 38: createContext

## Spiegazione dell'argomento

### Cos'è createContext
**createContext(defaultValue)** crea un oggetto Context: un "canale" di dati che può essere fornito da un Provider e consumato da qualsiasi componente discendente, senza passare per le props.

### A cosa serve e perché si usa
Risolve il prop drilling per stato condiviso (tema, utente loggato, lingua, carrello). Il defaultValue viene usato solo se un componente consuma il Context SENZA un Provider sopra di sé: utile anche come valore di fallback.

### Quando usarlo / Best practice
- Crea un Context per dominio logico (UserContext, ThemeContext, CartContext)
- File dedicato (es. UserContext.jsx) con export di context + custom hook
- Valore passato al Provider va memoizzato con useMemo se è un oggetto (evita re-render a catena)

## Traccia dell'Esercizio

Crea un ThemeContext con default "light", un Provider che lo rende "dark", e due componenti che lo consumano: uno dentro il Provider, uno fuori (usa il default).

### Requisiti:
1. createContext con defaultValue
2. Provider con value diverso dal default
3. Due consumer: dentro (dark) e fuori (light/default)

### Domande di riflessione:
1. Quando viene usato il defaultValue?
2. Perché memoizzare il value del Provider?
