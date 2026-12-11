# Esercizio 24: Fetch API

## Spiegazione dell'argomento

### Cos'è Fetch API
**fetch** è l'API nativa del browser per fare richieste HTTP asincrone. Restituisce una Promise che si risolve con la Response, da cui si estraggono i dati con `.json()`.

```jsx
fetch('https://api.example.com/data')
  .then(res => res.json())
  .then(data => console.log(data));
```

### A cosa serve e perché si usa
Permette di recuperare dati da server esterni senza librerie esterne (axios). È nativa, basata su Promise e integrata in tutti i browser moderni. In React, i dati ricevuti vanno nello stato per renderizzare la UI in modo reattivo.

### Quando usarlo / Best practice
- fetch per richieste semplici; axios per interceptor, timeout automatici, REST avanzati
- Controlla sempre `res.ok`: fetch NON lancia errori per status 4xx/5xx
- Gestisci sempre il caso di errore con `.catch()` o try/catch

## Traccia dell'Esercizio

Crea un componente che scarichi i post da JSONPlaceholder (`https://jsonplaceholder.typicode.com/posts?_limit=5`) e li visualizzi.

### Requisiti:
1. Fetch dei dati al mount
2. Salva i dati nello stato
3. Mostra titolo e body di ogni post
4. Gestisci errori di rete

### Domande di riflessione:
1. Perché serve .json() dopo fetch?
2. Cosa succede con uno status 404? (fetch non lancia errore!)
