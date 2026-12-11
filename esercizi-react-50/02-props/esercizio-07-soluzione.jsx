/**
 * Esercizio 07: Props Children
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è Props Children:
 * `children` è una prop speciale in React che rappresenta il contenuto passato tra
 * il tag di apertura e chiusura di un componente. È il modo principale per
 * implementare la composizione in React.
 * 
 * A cosa serve e perché si usa:
 * `children` permette di comporre componenti in modo flessibile e riutilizzabile.
 * È fondamentale per creare componenti wrapper che avvolgono contenuto arbitrario,
 * implementare layout (card, modal, tabs) e creare componenti di ordine superiore (HOC).
 * 
 * Quando usarlo / Best practice:
 * - Usa `children` quando vuoi creare componenti che avvolgono contenuto
 * - Usa altre props per opzioni e configurazione
 * - Puoi combinare `children` con altre props
 * - Usa `React.Children` API per manipolazioni avanzate
 * - Preferisci composizione all'eredità
 */

import React from 'react';

/**
 * Componente Card - Wrapper principale per la card
 * 
 * @param {Object} props - Props del componente
 * @param {string} props.title - Titolo opzionale della card (sovrascrive CardHeader)
 * @param {string} props.color - Colore tema della card (primary, secondary, success, etc.)
 * @param {React.ReactNode} props.children - Contenuto della card
 * 
 * Questo componente usa children per ricevere e renderizzare tutto il contenuto
 * che viene passato tra <Card> e </Card>.
 * 
 * children può contenere qualsiasi elemento React valido:
 * - Stringhe
 * - Elementi JSX
 * - Altri componenti
 * - Array di elementi
 * - Funzioni (render props)
 */
function Card({ children, title, color = 'primary' }) {
  // Definiamo i colori per il tema
  const colorThemes = {
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8'
  };
  
  const cardColor = colorThemes[color] || colorThemes.primary;

  return (
    <div 
      className="card"
      style={{
        border: `1px solid ${cardColor}`,
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#fff'
      }}
    >
      {/* Se title è fornito, mostra un header aggiuntivo */}
      {title && (
        <div 
          style={{
            backgroundColor: cardColor,
            color: 'white',
            padding: '12px 16px',
            fontSize: '18px',
            fontWeight: 'bold'
          }}
        >
          {title}
        </div>
      )}
      
      {/* Renderizza i children - questo è il contenuto principale */}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

/**
 * Componente CardHeader - Header della card
 * 
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Contenuto dell'header
 * @param {string} props.className - Classi CSS aggiuntive
 * 
 * Questo componente dimostra l'uso di children per il contenuto principale
 * e className per personalizzazione. Viene usato all'interno di Card.
 */
function CardHeader({ children, className = '' }) {
  return (
    <div 
      className={`card-header ${className}`}
      style={{
        padding: '12px 16px',
        borderBottom: '1px solid #eee',
        fontSize: '16px',
        fontWeight: '600'
      }}
    >
      {children}
    </div>
  );
}

/**
 * Componente CardBody - Corpo principale della card
 * 
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Contenuto del body
 * @param {string} props.className - Classi CSS aggiuntive
 * 
 * Questo è il componente che conterrà il contenuto principale della card.
 */
function CardBody({ children, className = '' }) {
  return (
    <div 
      className={`card-body ${className}`}
      style={{
        padding: '16px',
        fontSize: '14px',
        lineHeight: '1.6'
      }}
    >
      {children}
    </div>
  );
}

/**
 * Componente CardFooter - Footer della card
 * 
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Contenuto del footer
 * @param {string} props.className - Classi CSS aggiuntive
 * 
 * Questo componente mostra informazioni aggiuntive o azioni nella parte inferiore.
 */
function CardFooter({ children, className = '' }) {
  return (
    <div 
      className={`card-footer ${className}`}
      style={{
        padding: '12px 16px',
        borderTop: '1px solid #eee',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px'
      }}
    >
      {children}
    </div>
  );
}

/**
 * Componente App - Mostra diverse card di esempio
 * 
 * Questo componente dimostra come usare la composizione per creare
 * diverse configurazioni di card usando children.
 */
function App() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px' }}>
        Card Composition with Children Prop
      </h1>
      
      {/* Esempio 1: Card semplice con solo children */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px' }}>Esempio 1: Card Semplice</h3>
          <Card color="primary">
            <p>Questo è un contenuto semplice passato come children.</p>
            <p>Può contenere qualsiasi elemento React valido.</p>
          </Card>
        </div>
        
        {/* Esempio 2: Card con composizione di componenti */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px' }}>Esempio 2: Card Composita</h3>
          <Card color="success">
            <CardHeader>Product Information</CardHeader>
            <CardBody>
              <h4>Premium Headphones</h4>
              <p>High-quality noise-cancelling headphones with exceptional sound.</p>
              <p><strong>Price:</strong> $299.99</p>
            </CardBody>
            <CardFooter>
              <button 
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Add to Cart
              </button>
              <button 
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Learn More
              </button>
            </CardFooter>
          </Card>
        </div>
        
        {/* Esempio 3: Card con title prop */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '16px' }}>Esempio 3: Card con Title</h3>
          <Card title="User Profile" color="info">
            <CardBody>
              <p><strong>Name:</strong> John Doe</p>
              <p><strong>Email:</strong> john@example.com</p>
              <p><strong>Role:</strong> Developer</p>
            </CardBody>
          </Card>
        </div>
      </div>
      
      {/* Esempio 4: Multiple cards in una griglia */}
      <h2 style={{ marginBottom: '20px' }}>Product Cards Grid</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <Card color="primary">
          <CardHeader>Product 1</CardHeader>
          <CardBody>
            <p>Description for Product 1</p>
          </CardBody>
          <CardFooter>
            <button style={{ padding: '6px 12px' }}>View</button>
          </CardFooter>
        </Card>
        
        <Card color="success">
          <CardHeader>Product 2</CardHeader>
          <CardBody>
            <p>Description for Product 2</p>
          </CardBody>
          <CardFooter>
            <button style={{ padding: '6px 12px' }}>View</button>
          </CardFooter>
        </Card>
        
        <Card color="warning">
          <CardHeader>Product 3</CardHeader>
          <CardBody>
            <p>Description for Product 3</p>
          </CardBody>
          <CardFooter>
            <button style={{ padding: '6px 12px' }}>View</button>
          </CardFooter>
        </Card>
        
        <Card color="danger">
          <CardHeader>Product 4</CardHeader>
          <CardBody>
            <p>Description for Product 4</p>
          </CardBody>
          <CardFooter>
            <button style={{ padding: '6px 12px' }}>View</button>
          </CardFooter>
        </Card>
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          marginTop: '40px'
        }}
      >
        <h3>Spiegazione Props Children:</h3>
        
        <h4>1. Cos'è children:</h4>
        <p>
          <code>children</code> è una prop speciale che contiene tutto il contenuto 
          passato tra i tag di apertura e chiusura di un componente. 
          È una feature fondamentale di React che enables composition.
        </p>
        
        <h4>2. Tipi di children:</h4>
        <ul>
          <li><strong>Stringa:</strong> <code>&lt;Card&gt;Hello&lt;/Card&gt;</code></li>
          <li><strong>Elemento JSX:</strong> <code>&lt;Card&gt;&lt;h2&gt;Title&lt;/h2&gt;&lt;/Card&gt;</code></li>
          <li><strong>Multipli children:</strong> <code>&lt;Card&gt;&lt;h2&gt;Title&lt;/h2&gt;&lt;p&gt;Content&lt;/p&gt;&lt;/Card&gt;</code></li>
          <li><strong>Funzione (render props):</strong> <code>&lt;Card&gt;{({ onClick }) => ...}&lt;/Card&gt;</code></li>
          <li><strong>Array:</strong> <code>&lt;Card&gt;{[1,2,3].map(...)}&lt;/Card&gt;</code></li>
        </ul>
        
        <h4>3. Vantaggi della composizione:</h4>
        <ul>
          <li><strong>Flessibilità:</strong> Puoi passare qualsiasi contenuto</li>
          <li><strong>Riutilizzabilità:</strong> Componenti wrapper possono essere usati ovunque</li>
          <li><strong>Separazione delle responsabilità:</strong> Card gestisce il layout, i figli il contenuto</li>
          <li><strong>Manutenibilità:</strong> Facile da modificare e estendere</li>
        </ul>
        
        <h4>4. React.Children API:</h4>
        <p>
          Per manipolazioni avanzate di children, React fornisce l'API 
          <code>React.Children</code> con metodi come:
        </p>
        <ul>
          <li><code>React.Children.map(children, fn)</code> - Mappa ogni child</li>
          <li><code>React.Children.forEach(children, fn)</code> - Itera su ogni child</li>
          <li><code>React.Children.count(children)</code> - Conta il numero di children</li>
          <li><code>React.Children.only(children)</code> - Restituisce l'unico child (lancia errore se più di uno)</li>
          <li><code>React.Children.toArray(children)</code> - Converte children in array</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione dei componenti
export { Card, CardHeader, CardBody, CardFooter };
export default App;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Differenza tra children e altre props:
 *    - children è una prop speciale che React gestisce in modo particolare
 *    - Può contenere qualsiasi elemento React valido (non solo primitive)
 *    - Viene passata implicitamente senza bisogno di dichiararla esplicitamente
 *    - Può essere una singola entità o un array di entità
 * 
 * 2. Perché children è una "prop speciale":
 *    - È definita automaticamente da React per ogni componente
 *    - Può essere passata in modo dichiarativo con la sintassi JSX
 *    - Supporta la composizione nativa di componenti
 *    - È fondamentale per il pattern di "compound components"
 *    - Viene gestita in modo ottimizzato dall'algoritmo di reconciliation
 * 
 * 3. Gestione children undefined:
 *    Se children potrebbe essere undefined, puoi:
 *    
 *    a) Fornire un valore predefinito:
 *       function Component({ children = <div>Default</div> }) { ... }
 *    
 *    b) Rendering condizionale:
 *       {children && <div>{children}</div>}
 *    
 *    c) Usare React.Children.count per verificare:
 *       if (React.Children.count(children) > 0) { ... }
 * 
 * 4. Vantaggi della composizione vs ereditarietà:
 *    
 *    EREDITARIETÀ:
 *    - Crea gerarchie rigide
 *    - Difficile da comprendere e mantenere
 *    - Tight coupling tra classi
 *    - Poca flessibilità
 *    
 *    COMPOSIZIONE:
 *    - Crea componenti indipendenti
 *    - Facile da comprendere (ogni componente è isolato)
 *    - Loose coupling (i componenti non dipendono l'uno dall'altro)
 *    - Alta flessibilità (puoi comporre in qualsiasi modo)
 *    - Preferita in React (e in generale in programmazione moderna)
 * 
 * 5. Quando usare React.Children API:
 *    - Quando devi manipolare children prima di renderizzarli
 *    - Quando devi aggiungere props a ogni child (es. className, style)
 *    - Quando devi contare o iterare su children
 *    - Quando devi validare children
 *    - Quando devi gestire children multipli in modo avanzato
 */
