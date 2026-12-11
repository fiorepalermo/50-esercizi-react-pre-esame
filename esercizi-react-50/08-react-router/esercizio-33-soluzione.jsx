/**
 * Esercizio 33: BrowserRouter e Routes
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: BrowserRouter abilita il routing (History API) al top-level;
 * Routes contiene le Route e sceglie quella che matcha l'URL.
 *
 * A cosa serve: Mappa dichiarativa URL -> componente. v6 matcha la route
 * più specifica; path="*" cattura tutto il resto (404).
 *
 * Quando usarlo / Best practice: BrowserRouter una sola volta, in main.jsx.
 * Route 404 sempre presente. Layout condivisi con route annidate.
 */

import React from 'react';

// NOTA DIDATTICA: questo file documenta la struttura reale. Per eseguirlo:
//   npm install react-router-dom
// Il codice sotto mostra la configurazione completa come riferimento.

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h2>BrowserRouter & Routes — struttura reale</h2>

      <pre style={{ background: '#333', color: '#fff', padding: 15, overflowX: 'auto' }}>
{`// main.jsx — BrowserRouter avvolge TUTTA l'app
import { BrowserRouter } from 'react-router-dom';
import App from './App';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx — mappa URL -> componenti
import { Routes, Route, NavLink, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/products">Products</NavLink>
      </nav>
      <Outlet /> {/* qui renderizza la route figlia attiva */}
    </>
  );
}

function NotFound() {
  return <h2>404 - Page Not Found</h2>;
}

function App() {
  return (
    <Routes>
      {/* Route annidata: Layout avvolge le pagine figlie */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />          {/* "/" esatto */}
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
      </Route>

      {/* path="*" cattura QUALSIASI altro URL: 404. Deve stare per ULTIMO,
          altrimenti catturerebbe tutte le rotte definite dopo di lui. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}`}
      </pre>

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Punti chiave:</h4>
        <ul>
          <li>
            <strong>BrowserRouter</strong>: una sola istanza, al top-level
            (main.jsx). Fornisce history e location a tutta l'app.
          </li>
          <li>
            <strong>Routes</strong>: renderizza SOLO la prima Route che matcha
            l'URL corrente (v6 sceglie la più specifica).
          </li>
          <li>
            <strong>Route</strong>: path + element. Le route annidate con
            &lt;Outlet /&gt; permettono layout condivisi (nav, footer).
          </li>
          <li>
            <strong>404</strong>: path="*" sempre come ultima route.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - In v5 esisteva <Switch>; in v6 si usa <Routes>.
 * - element={<Comp />} (v6) sostituisce component={Comp} (v5).
 * - I path figli NON iniziano con "/": sono relativi al padre.
 */
