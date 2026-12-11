# Esercizio 32: SPA e React Router

## Spiegazione dell'argomento

### Cos'è una SPA
Una **Single Page Application** carica una sola pagina HTML e aggiorna dinamicamente il contenuto via JavaScript, senza ricaricare la pagina. **React Router** è la libreria standard per gestire la navigazione in una SPA React: mappa URL ↔ componenti senza request al server per ogni "pagina".

### A cosa serve e perché si usa
Con tag `<a>` normali, ogni navigazione ricaricherebbe tutta la pagina (perdita di stato, flash bianco, nuova esecuzione dell'app). Il router intercetta la navigazione, cambia il componente renderizzato e aggiorna l'URL con la History API: esperienza fluida da app nativa.

### Quando usarlo / Best practice
- Usa il router per ogni app con più "pagine"/viste
- `<a>` solo per link esterni (altri siti, download)
- Installazione: `npm install react-router-dom`
- BrowserRouter va montato al livello più alto dell'app

## Traccia dell'Esercizio

Crea la struttura base di una SPA con tre "pagine": Home, About, Contact. Mostra il contenuto in base al route simulato nello stato (senza ancora react-router-dom), poi documenta la configurazione reale con BrowserRouter.

### Requisiti:
1. Stato con la pagina corrente
2. Funzione di navigazione che cambia lo stato
3. Rendering condizionale delle tre pagine
4. Commento con il codice reale di react-router-dom

### Domande di riflessione:
1. Qual è la differenza tra BrowserRouter e HashRouter?
2. Cosa succede allo stato React con un tag <a> normale?
