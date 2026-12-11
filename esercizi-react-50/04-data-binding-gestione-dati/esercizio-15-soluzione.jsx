/**
 * Esercizio 15: Rendering Liste
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Il rendering di liste è la creazione di elementi React dinamici da un
 * array usando .map(), che trasforma ogni elemento in JSX.
 *
 * A cosa serve: Renderizza collezioni in modo dichiarativo e DRY. Se l'array
 * cambia, la UI si aggiorna automaticamente (reattività di React).
 *
 * Quando usarlo / Best practice: Sempre per collezioni. Usa key univoche e
 * stabili (ID, non index). Gestisci liste vuote con rendering condizionale.
 */

import React from 'react';

// Dati di esempio
const products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
  { id: 2, name: 'T-Shirt', price: 19.99, category: 'Clothing' },
  { id: 3, name: 'Novel', price: 14.99, category: 'Books' },
  { id: 4, name: 'Smartphone', price: 699.99, category: 'Electronics' },
];

// Componente singolo prodotto - riceve i dati tramite props
function ProductItem({ product }) {
  return (
    <li style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
      <strong>{product.name}</strong> - ${product.price.toFixed(2)}{' '}
      <em>({product.category})</em>
    </li>
  );
}

// Componente lista - usa .map() per renderizzare ogni prodotto
function ProductList({ products }) {
  return (
    <div>
      <h2>Product List</h2>
      {/* .map() trasforma ogni prodotto in un elemento JSX.
          key={product.id} aiuta React a tracciare ogni elemento. */}
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </ul>
      )}
    </div>
  );
}

function App() {
  return <ProductList products={products} />;
}

export default App;

/**
 * NOTE:
 * - .map() restituisce un NUOVO array di elementi JSX che React renderizza.
 * - key deve essere univoca e stabile: usa ID, non l'indice, soprattutto
 *   se la lista può essere riordinata o filtrata.
 * - Il rendering condizionale (products.length === 0) gestisce la lista vuota.
 */
