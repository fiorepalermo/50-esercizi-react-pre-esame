# Esercizio 40: useContext Hook + Custom Hook

## Spiegazione dell'argomento

### Cos'è useContext
**useContext(Ctx)** è l'Hook che legge il valore del Context nel componente funzionale corrente, senza Consumer né props. Il componente si "iscrive" al Context: re-renderizza automaticamente quando il value del Provider cambia.

### A cosa serve e perché si usa
Accesso diretto e leggibile allo stato condiviso. Il pattern professionale è il **custom hook**: es. `useTheme()` incapsula useContext(ThemeContext), aggiunge validazione (errore se usato fuori dal Provider) e nasconde l'implementazione ai componenti.

### Quando usarlo / Best practice
- Esporta sempre un custom hook (useXxx) invece di esporre il Context grezzo
- Lancia un errore nel custom hook se il Context è null (Provider mancante)
- Separazione: Context per lo stato, custom hook per l'accesso + logica

## Traccia dell'Esercizio

Crea un AuthContext completo con custom hook useAuth: login/logout, stato utente, errore se usato fuori dal Provider.

### Requisiti:
1. AuthContext + AuthProvider con stato user
2. Custom hook useAuth con validazione
3. Componente che fa login/logout tramite useAuth
4. Errore chiaro se useAuth è usato senza Provider

### Domande di riflessione:
1. Perché validare il Context nel custom hook?
2. Come separare stato e azioni in due Context?
