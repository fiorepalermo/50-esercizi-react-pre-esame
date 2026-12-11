/**
 * Esercizio 32: SPA e React Router
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Una SPA carica una pagina HTML sola e cambia contenuto via JS.
 * React Router mappa URL <-> componenti senza ricaricare la pagina.
 *
 * A cosa serve: Con <a> normali ogni navigazione ricaricherebbe tutto
 * (stato perso, flash, ri-esecuzione dell'app). Il router simula pagine
 * intercettando la navigazione con la History API.
 *
 * Quando usarlo / Best practice: Sempre per app multi-vista. BrowserRouter
 * al top-level; <a> solo per link esterni.
 */

import React, { useState } from 'react';

// Pagine "finte" per simulare una SPA senza react-router-dom installato
function Home() {
  return <h2>Home Page</h2>;
}
function About() {
  return <h2>About Page</h2>;
}
function Contact() {
  return <h2>Contact Page</h2>;
}

function App() {
  // In una SPA il "route corrente" è essenzialmente uno stato
  const [page, setPage] = useState('home');

  // Navigazione: cambia lo stato -> React renderizza la pagina giusta.
  // NIENTE reload: questo è il cuore di una SPA.
  const navigate = (target) => setPage(target);

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>SPA Demo</h1>

      <nav style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {/* NOTA: in un'app reale useresti <Link> di react-router-dom, non <a> */}
        {['home', 'about', 'contact'].map((p) => (
          <a
            key={p}
            href={`#${p}`}
            onClick={(e) => {
              e.preventDefault(); // blocca il comportamento nativo del link
              navigate(p);
            }}
            style={{ fontWeight: page === p ? 'bold' : 'normal' }}
          >
            {p}
          </a>
        ))}
      </nav>

      {/* Rendering condizionale = "routing" elementare */}
      {page === 'home' && <Home />}
      {page === 'about' && <About />}
      {page === 'contact' && <Contact />}

      <div style={{ marginTop: 30, padding: 15, background: '#f8f9fa' }}>
        <h4>Configurazione reale con react-router-dom:</h4>
        <pre style={{ background: '#333', color: '#fff', padding: 10 }}>
{`// main.jsx
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>`}
        </pre>
        <p style={{ fontSize: 13 }}>
          BrowserRouter vs HashRouter: il primo usa URL puliti (/about) con la
          History API (richiede configurazione del server); il secondo usa
          /#/about, funziona ovunque ma è meno elegante.
        </p>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Con <a> normale, il browser scarica di nuovo tutta la pagina: lo stato
 *   React (carrello, input, ecc.) viene perso.
 * - e.preventDefault() nel demo simula ciò che <Link> fa automaticamente.
 */
