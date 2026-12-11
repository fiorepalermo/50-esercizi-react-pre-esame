/**
 * Esercizio 04: Virtual DOM
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è il Virtual DOM:
 * Il Virtual DOM è una rappresentazione leggera in memoria del DOM reale.
 * È uno dei concetti chiave che rende React così performante.
 * Quando lo stato cambia, React crea un nuovo Virtual DOM, lo confronta con
 * quello precedente (diffing), calcola le differenze (reconciliation) e applica
 * solo le modifiche necessarie al DOM reale (commit).
 * 
 * A cosa serve e perché si usa:
 * Il Virtual DOM risolve il problema delle performance scadenti nelle applicazioni
 * web complesse. Invece di aggiornare direttamente il DOM (lento), React:
 * 1. Fa tutte le modifiche in memoria (veloce)
 * 2. Calcola le differenze minime necessarie
 * 3. Applica solo quelle differenze al DOM reale
 * Questo minimizza le operazioni sul DOM e migliore le performance.
 * 
 * Quando usarlo / Best practice:
 * - React usa automaticamente il Virtual DOM, non serve attivarlo
 * - Non manipolare direttamente il DOM (usare sempre React)
 * - Evita cambiamenti di stato inutili
 * - Usa `key` nelle liste per aiutare React a identificare i cambiamenti
 * - Mantieni i componenti puri
 * - Evita forceUpdate()
 * 
 * Algoritmo di Reconciliation:
 * 1. Elementi di tipo diverso: distrugge vecchio albero, ricrea nuovo
 * 2. Elementi DOM stesso tipo: aggiorna solo attributi modificati
 * 3. Componenti stesso tipo: mantiene istanza, aggiorna props
 * 4. Liste con key: usa key per identificare elementi aggiunti/rimossi/riordinati
 */

import React, { useState, useEffect } from 'react';

/**
 * Componente VirtualDOMDemo - Dimostra il funzionamento del Virtual DOM
 * 
 * Questo componente mostra come React gestisce il re-render usando il Virtual DOM.
 * Attraverso console.log, possiamo vedere il flusso di esecuzione e comprendere
 * che React non aggiorna direttamente il DOM ad ogni cambiamento di stato.
 */
function VirtualDOMDemo() {
  // uso useState per gestire il contatore
  // Ogni chiamata a setCount triggera un re-render del componente
  const [count, setCount] = useState(0);

  // uso useEffect per loggare il ciclo di vita del componente
  // Questo effetto viene eseguito dopo ogni render
  useEffect(() => {
    console.log(`[Virtual DOM Demo] Componente montato/aggiornato - count: ${count}`);
    
    // Quando il componente viene aggiornato (count cambia), questo console.log viene eseguito
    console.log(`[Virtual DOM Demo] Nuovo stato: count = ${count}`);
    
    // Funzione di cleanup - viene eseguita prima del prossimo effetto o allo smontaggio
    return () => {
      console.log(`[Virtual DOM Demo] Cleanup prima del prossimo render - count era: ${count}`);
    };
  }, [count]); // Dipendenza: count - effetto viene eseguito ogni volta che count cambia

  // Funzione per incrementare il contatore
  // Nota: Questa funzione viene ricreata ad ogni render, ma React gestisce
  // l'event handler in modo efficiente (non triggera re-render quando la funzione cambia)
  const handleIncrement = () => {
    console.log(`[Virtual DOM Demo] Pulsante cliccato - count attuale: ${count}`);
    console.log(`[Virtual DOM Demo] Sto per chiamare setCount(${count + 1})`);
    setCount(count + 1);
    console.log(`[Virtual DOM Demo] setCount chiamato - React schedulerà un re-render`);
  };

  // Render del componente
  console.log(`[Virtual DOM Demo] Inizio render - count: ${count}`);
  
  return (
    <div className="virtual-dom-demo" style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h2>Virtual DOM Demo</h2>
      <p>
        Contatore: <strong>{count}</strong>
      </p>
      <button 
        onClick={handleIncrement}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Incrementa
      </button>
      
      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p><strong>Cosa succede quando clicchi il pulsante:</strong></p>
        <ol>
          <li>Viene chiamato <code>setCount(count + 1)</code></li>
          <li>React <strong>schedule</strong> un re-render del componente</li>
          <li>React <strong>crea un nuovo Virtual DOM</strong> con count aggiornato</li>
          <li>React <strong>confronta</strong> il nuovo Virtual DOM con quello precedente</li>
          <li>React <strong>calcola le differenze</strong> (solo il testo del contatore è cambiato)</li>
          <li>React <strong>applica solo la modifica necessaria</strong> al DOM reale</li>
          <li>Viene eseguito <code>useEffect cleanup</code> del render precedente</li>
          <li>Viene eseguito <code>useEffect</code> con il nuovo count</li>
          <li>Il componente viene <strong>re-renderizzato</strong> con il nuovo stato</li>
        </ol>
      </div>
      
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <p><strong>Osserva la console del browser per vedere il flusso completo!</strong></p>
        <p style={{ fontSize: '12px' }}>
          Nota: Il render viene eseguito <strong>due volte</strong> per ogni click:
          una volta per il render corrente (con count vecchio) e una volta per il nuovo
          render (con count aggiornato). Questo è normale in React!
        </p>
      </div>
    </div>
  );
}

// Esportazione del componente
export default VirtualDOMDemo;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché non aggiornare direttamente il DOM:
 *    Il DOM reale è lento. Ogni modifica triggera:
 *    - Reflow: il browser calcola le dimensioni e la posizione degli elementi
 *    - Repaint: il browser ridisegna gli elementi modificati
 *    - Composite: il browser combina i layer per mostrare il risultato finale
 *    Fare queste operazioni per ogni piccolo cambiamento rende l'applicazione lenta.
 * 
 * 2. Virtual DOM vs Shadow DOM:
 *    - Virtual DOM: è un concetto di React, rappresentazione in memoria del DOM
 *    - Shadow DOM: è una feature del browser, permette di incapsulare DOM e CSS
 *    Sono due concetti diversi che risolvono problemi diversi.
 * 
 * 3. Ottimizzazione del re-render:
 *    React usa diverse ottimizzazioni:
 *    - Batch update: raggruppa più setState in un unico re-render
 *    - Diffing algorithm: confronta solo i componenti che potrebbero essere cambiati
 *    - Memoization: memoizza i componenti per evitare re-render inutili (React.memo)
 *    - Pure components: componenti che si re-renderizzano solo se le props cambiano
 * 
 * 4. Importanza della prop `key`:
 *    La prop `key` aiuta React a:
 *    - Identificare quali elementi sono stati aggiunti/rimossi/riordinati
 *    - Mantenere lo stato dei componenti (es. input in una lista)
 *    - Ottimizzare il re-render (evita di ricreare tutti gli elementi)
 *    
 *    Senza key o con key sbagliate (es. index come key), React:
 *    - Può ricreare componenti inutilmente
 *    - Può perdere lo stato dei componenti
 *    - Può avere performance scadenti
 * 
 * 5. Flusso di un update:
 *    setState() -> Schedule update -> Create new Virtual DOM -> Diffing -> 
 *    Reconciliation -> Commit changes to real DOM -> Re-render
 * 
 *    Tutto questo avviene in modo sincrono e molto veloce!
 */
