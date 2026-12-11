/**
 * Esercizio 34: Route e Link / NavLink
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Link naviga lato client senza reload; NavLink aggiunge lo stato
 * "attivo" quando la sua route corrisponde all'URL corrente.
 *
 * A cosa serve: <a> ricaricherebbe la pagina (stato perso). Link intercetta il
 * click e cambia la vista. NavLink evidenzia la voce attiva della navbar.
 *
 * Quando usarlo / Best practice: Link per navigazione interna, <a> per esterni.
 * NavLink con className={({isActive}) => ...} per lo stile attivo; prop end
 * per il match esatto.
 */

// Per eseguire: npm install react-router-dom
import React from 'react';
// import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

// --- Componenti pagina (demo semplificata senza router attivo) ---

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 699 },
];

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
      {/* NavLink: sa se è "attivo" (route corrente) e lo espone via isActive.
          className come funzione permette stili dinamici. */}
      {/*
      <NavLink
        to="/"
        end                                    // match ESATTO: "/" non matcha "/about"
        className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/products"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Products
      </NavLink>
      */}

      {/* Demo senza router installato: simuliamo i NavLink */}
      {['Home', 'Products'].map((label) => (
        <a
          key={label}
          href={`#${label}`}
          onClick={(e) => e.preventDefault()}
          style={{ textDecoration: 'none' }}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

function HomePage() {
  return (
    <div>
      <h2>Home</h2>
      {/* Link: navigazione interna senza reload.
          Link accetta anche state: <Link to="/detail" state={{from: 'home'}} /> */}
      <p>
        Go to{' '}
        {/* <Link to="/products">Products</Link> */}
        <a href="#products" onClick={(e) => e.preventDefault()}>
          Products (Link)
        </a>
      </p>
    </div>
  );
}

function ProductsPage() {
  return (
    <div>
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            {p.name} — ${p.price}{' '}
            {/* Link con parametro dinamico nell'URL: /products/:id */}
            {/* <Link to={`/products/${p.id}`}>View</Link> */}
            <a href={`#product-${p.id}`} onClick={(e) => e.preventDefault()}>
              View
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Link & NavLink Demo</h1>
      <Navbar />

      <pre style={{ background: '#333', color: '#fff', padding: 15, overflowX: 'auto' }}>
{`<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/products" element={<ProductsPage />} />
</Routes>

// Link: navigazione lato client
<Link to="/products">Products</Link>
<Link to="/products/1">Product 1</Link>

// NavLink: evidenzia la voce attiva
<NavLink
  to="/"
  end
  className={({ isActive }) => isActive ? 'active' : ''}
>
  Home
</NavLink>`}
      </pre>

      <div style={{ padding: 15, background: '#f8f9fa' }}>
        <h4>Link vs NavLink:</h4>
        <ul>
          <li>
            <strong>Link</strong>: naviga senza reload. Uso generale.
          </li>
          <li>
            <strong>NavLink</strong>: Link + info se la route è attiva. Uso:
            navbar, tab, menu.
          </li>
          <li>
            <strong>end</strong>: senza end, NavLink to="/" è attivo anche su
            "/about" (match prefisso). Con end matcha solo "/" esatto.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - <a href> con route interna = ricaricamento completo: MAI per navigazione interna.
 * - Link mantiene lo stato React; passa dati con la prop state.
 */
