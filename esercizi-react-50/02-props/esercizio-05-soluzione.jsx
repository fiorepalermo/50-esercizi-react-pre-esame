/**
 * Esercizio 05: Passaggio Props
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è Props:
 * Props (Properties) sono il meccanismo principale per passare dati da un componente
 * padre a un componente figlio in React. Sono sola lettura (immutable) e non possono
 * essere modificate direttamente dal componente figlio.
 * 
 * A cosa serve e perché si usa:
 * Le props servono a passare dati da padre a figlio in modo dichiarativo, configurare
 * componenti figli, mantenere l'isolamento tra componenti e renderli riutilizzabili.
 * Rispetto ad altri approcci (JavaScript vanilla, jQuery), React offre un sistema
 * tipo-safe e dichiarativo per il passaggio dati.
 * 
 * Quando usarlo / Best practice:
 * - Usa props ogni volta che devi passare dati da padre a figlio
 * - Usa nomi descrittivi per le props
 * - Usa destrutturazione per estrarre le props
 * - Non modificare mai direttamente le props
 * - Fornisci valori predefiniti per props opzionali
 * - Valida il tipo delle props (con PropTypes o TypeScript)
 */

import React from 'react';

/**
 * Dati di esempio per i prodotti
 * Questo array verra usato per popolare la ProductList
 */
const sampleProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 1299.99,
    description: "Latest iPhone with A17 Pro chip, advanced camera system, and titanium design",
    inStock: true,
    rating: 5
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 1199.99,
    description: "Flagship Android smartphone with 200MP camera and S Pen support",
    inStock: true,
    rating: 4.8
  },
  {
    id: 3,
    name: "MacBook Pro 14"",
    price: 2499.00,
    description: "Powerful laptop with M2 Pro chip, 14-inch Liquid Retina XDR display",
    inStock: false,
    rating: 4.9
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 399.99,
    description: "Premium noise-cancelling headphones with exceptional sound quality",
    inStock: true,
    rating: 4.7
  }
];

/**
 * Componente Product - Visualizza le informazioni di un singolo prodotto
 * 
 * @param {Object} props - Props del componente
 * @param {string} props.name - Nome del prodotto
 * @param {number} props.price - Prezzo del prodotto
 * @param {string} props.description - Descrizione del prodotto
 * @param {boolean} props.inStock - Se il prodotto è disponibile
 * @param {number} props.rating - Valutazione del prodotto (1-5)
 * 
 * Questo componente riceve tutte le informazioni del prodotto come props
 * e le visualizza in un formato ben formattato.
 */
function Product({ name, price, description, inStock, rating }) {
  // Formattazione prezzo con 2 decimali
  const formattedPrice = price.toFixed(2);
  
  // Generazione stelle per la valutazione
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#FFD700' : '#CCC' }}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div 
      className="product" 
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px 0',
        maxWidth: '400px'
      }}
    >
      <h3 style={{ marginTop: 0, color: '#333' }}>{name}</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', margin: '8px 0' }}>
        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
          ${formattedPrice}
        </span>
        {inStock ? (
          <span 
            style={{
              marginLeft: '12px',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          >
            In Stock
          </span>
        ) : (
          <span 
            style={{
              marginLeft: '12px',
              backgroundColor: '#dc3545',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          >
            Out of Stock
          </span>
        )}
      </div>
      
      <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
        {description}
      </p>
      
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '12px' }}>
        <span style={{ marginRight: '8px', fontSize: '14px' }}>Rating:</span>
        <div style={{ display: 'flex' }}>
          {renderStars()}
        </div>
      </div>
    </div>
  );
}

/**
 * Componente ProductList - Visualizza una lista di prodotti
 * 
 * @param {Object} props - Props del componente
 * @param {Array} props.products - Array di prodotti da visualizzare
 * 
 * Questo componente riceve un array di prodotti e renderizza un Product
 * per ogni elemento dell'array, passandogli le props necessarie.
 */
function ProductList({ products }) {
  return (
    <div className="product-list">
      <h2 style={{ textAlign: 'center', color: '#333' }}>Our Products</h2>
      
      {/* Mapping dell'array products per renderizzare ogni Product
           Ogni Product riceve tutte le proprietà del prodotto come props
           La prop key è fondamentale per React per identificare ogni elemento
      */}
      {products.map((product) => (
        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
          inStock={product.inStock}
          rating={product.rating}
        />
      ))}
      
      {/* Se non ci sono prodotti, mostra un messaggio */}
      {products.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>
          No products available
        </p>
      )}
    </div>
  );
}

/**
 * Componente App - Componente principale che mostri la lista di prodotti
 * 
 * Questo è il componente padre che fornisce i dati (prodotti) al componente
 * figlio ProductList. Demonstra il passaggio props da padre a figlio.
 */
function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#007bff' }}>
        E-commerce Product Listing
      </h1>
      
      {/* Passiamo l'array sampleProducts come prop al componente ProductList */}
      <ProductList products={sampleProducts} />
      
      <div 
        style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}
      >
        <h3>Spiegazione del Passaggio Props:</h3>
        <ol>
          <li>
            <strong>App (Padre)</strong> ha i dati (sampleProducts) e li passa come prop 
            <code>products</code> al figlio <strong>ProductList</strong>
          </li>
          <li>
            <strong>ProductList (Figlio)</strong> riceve la prop <code>products</code> e la usa
          </li>
          <li>
            <strong>ProductList</strong> iterare sull'array <code>products</code> con map()
          </li>
          <li>
            Per ogni prodotto, <strong>ProductList</strong> renderizza un 
            <strong>Product</strong> e gli passa tutte le proprietà come props
          </li>
          <li>
            <strong>Product (Nipote)</strong> riceve le props e le visualizza
          </li>
        </ol>
        <p>
          <strong>Flusso dei dati:</strong> App → ProductList → Product
        </p>
        <p>
          <strong>Importante:</strong> Le props fluiscono SOLO in una direzione (padre → figlio)
        </p>
      </div>
    </div>
  );
}

// Esportazione dei componenti
export { Product, ProductList };
export default App;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché le props sono sola lettura:
 *    Le props sono sola lettura per mantenere il flusso dati unidirezionale e prevedibile.
 *    Se un componente figlio potesse modificare le props, sarebbe difficile tracciare
 *    i cambiamenti di stato e il flusso dei dati nell'applicazione.
 *    
 *    Se un figlio ha bisogno di modificare dati, deve:
 *    - Ricevere una callback function come prop dal padre
 *    - Chiamare quella funzione per richiedere il cambiamento
 *    - Il padre decide se e come aggiornare lo stato
 * 
 * 2. Vantaggi del flusso dati unidirezionale:
 *    - Più facile da debuggare: sai sempre da dove vengono i dati
 *    - Più prevedibile: il comportamento è deterministico
 *    - Più facile da testare: puoi testare i componenti in isolamento
 *    - Più facile da mantenere: la logica è localizzata
 *    - Favorisce la composizione: i componenti sono indipendenti
 * 
 * 3. Passaggio dati tra componenti non direttamente collegati:
 *    Se due componenti non hanno una relazione padre-figlio diretta, hai diverse opzioni:
 *    
 *    a) Lifting State Up: Solleva lo stato al comune antenato
 *       <Grandparent>
 *         <Parent1>
 *           <Child1 />  // Ha bisogno di dati da Child2
 *         </Parent1>
 *         <Parent2>
 *           <Child2 />  // Ha i dati
 *         </Parent2>
 *       </Grandparent>
 *       Soluzione: Sposta lo stato in Grandparent e passalo come props a entrambi
 *    
 *    b) Context API: Per dati che devono essere accessibili da molti componenti
 *    c) State Management (Redux, Zustand): Per applicazioni complesse
 *    d) Event Bus / Custom Events: Per comunicazione tra componenti distanti
 * 
 * 4. Funzioni come props:
 *    Puoi passare funzioni come props per permettere ai figli di comunicare con il padre:
 *    
 *    function Parent() {
 *      const [count, setCount] = useState(0);
 *      const handleIncrement = () => setCount(count + 1);
 *      return <Child onClick={handleIncrement} />;
 *    }
 *    
 *    function Child({ onClick }) {
 *      return <button onClick={onClick}>Click me</button>;
 *    }
 *    
 *    Questo è il pattern più comune per gestire interattività che modifica lo stato.
 */
