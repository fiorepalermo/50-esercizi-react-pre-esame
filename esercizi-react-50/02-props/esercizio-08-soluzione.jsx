/**
 * Esercizio 08: Props Default
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è Props Default:
 * Props Default è il meccanismo che permette di definire valori predefiniti per
 * le props di un componente React. Quando una prop non viene fornita, React usa
 * automaticamente il valore predefinito.
 * 
 * A cosa serve e perché si usa:
 * Props Default rende le props opzionali, previene errori quando una prop non viene
 * passata, migliora la developer experience e mantiene la retrocompatibilità.
 * Rispetto ad altre soluzioni (controlli manuali, state locale), è più dichiarativo
 * e mantenibile.
 * 
 * Quando usarlo / Best practice:
 * - Usa default props per props opzionali con valori ragionevoli
 * - Evita default props per props obbligatorie
 * - Usa valori che hanno senso per la maggior parte dei casi d'uso
 * - Documenta quali props sono opzionali e i loro default
 * - Per TypeScript, usa ?: per props opzionali con default
 * - Considera PropTypes per validazione aggiuntiva
 */

import React from 'react';

/**
 * Componente Button - Pulsante configurabile con props default
 * 
 * Questo componente dimostra l'uso di default props con la sintassi moderna
 * di destrutturazione con valori predefiniti.
 * 
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Contenuto del pulsante
 * @param {Function} props.onClick - Handler per il click (nessun default)
 * @param {string} props.type - Tipo del pulsante (default: 'button')
 * @param {string} props.color - Colore del pulsante (default: 'primary')
 * @param {string} props.size - Dimensione del pulsante (default: 'medium')
 * @param {boolean} props.disabled - Se disabilitato (default: false)
 * @param {boolean} props.rounded - Bordi arrotondati (default: false)
 * @param {boolean} props.fullWidth - Larghezza completa (default: false)
 */
function Button({
  children,
  onClick,
  // Default props definiti direttamente nella destrutturazione
  type = 'button',
  color = 'primary',
  size = 'medium',
  disabled = false,
  rounded = false,
  fullWidth = false
}) {
  // Mappatura colori
  const colorMap = {
    primary: {
      background: '#007bff',
      color: '#fff',
      hover: '#0069d9',
      active: '#0062cc'
    },
    secondary: {
      background: '#6c757d',
      color: '#fff',
      hover: '#5a6268',
      active: '#51585e'
    },
    success: {
      background: '#28a745',
      color: '#fff',
      hover: '#218838',
      active: '#1e7e34'
    },
    danger: {
      background: '#dc3545',
      color: '#fff',
      hover: '#c82333',
      active: '#bd2130'
    },
    warning: {
      background: '#ffc107',
      color: '#212529',
      hover: '#e0a800',
      active: '#d39e00'
    },
    info: {
      background: '#17a2b8',
      color: '#fff',
      hover: '#138496',
      active: '#117788'
    }
  };
  
  // Mappatura dimensioni
  const sizeMap = {
    small: {
      padding: '6px 12px',
      fontSize: '12px'
    },
    medium: {
      padding: '8px 16px',
      fontSize: '14px'
    },
    large: {
      padding: '12px 24px',
      fontSize: '16px'
    }
  };
  
  // Ottieni il tema del colore (fallback a primary se non valido)
  const theme = colorMap[color] || colorMap.primary;
  
  // Ottieni la dimensione (fallback a medium se non valido)
  const dimensions = sizeMap[size] || sizeMap.medium;
  
  // Applica stile in base alla prop fullWidth
  const widthStyle = fullWidth ? { width: '100%' } : {};
  
  // Applica stile in base alla prop rounded
  const borderStyle = rounded ? { borderRadius: '24px' } : { borderRadius: '4px' };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        // Base styles
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        
        // Theme styles
        backgroundColor: theme.background,
        color: theme.color,
        
        // Size styles
        padding: dimensions.padding,
        fontSize: dimensions.fontSize,
        
        // Custom styles
        ...widthStyle,
        ...borderStyle,
        
        // Hover state (inline style limitation: use CSS for production)
        ':hover': {
          backgroundColor: disabled ? theme.background : theme.hover
        }
      }}
      // Applica opacità per stato disabled
      style={disabled ? { ...style, opacity: 0.65 } : style}
    >
      {children}
    </button>
  );
}

/**
 * Componente App - Mostra diversi esempi di Button
 */
function App() {
  // Handler per i click
  const handleClick = (message) => () => {
    console.log(message);
    alert(message);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px' }}>
        Button Component with Default Props
      </h1>
      
      {/* Sezione: Colori */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Button Colors</h2>
        <p>Tutti i pulsanti usano il default per size, rounded, fullWidth</p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button color="primary" onClick={handleClick('Primary clicked')}>
            Primary
          </Button>
          <Button color="secondary" onClick={handleClick('Secondary clicked')}>
            Secondary
          </Button>
          <Button color="success" onClick={handleClick('Success clicked')}>
            Success
          </Button>
          <Button color="danger" onClick={handleClick('Danger clicked')}>
            Danger
          </Button>
          <Button color="warning" onClick={handleClick('Warning clicked')}>
            Warning
          </Button>
          <Button color="info" onClick={handleClick('Info clicked')}>
            Info
          </Button>
        </div>
      </div>
      
      {/* Sezione: Dimensioni */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Button Sizes</h2>
        <p>Tutti i pulsanti usano il default per color (primary), rounded, fullWidth</p>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center',
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button size="small" onClick={handleClick('Small clicked')}>
            Small
          </Button>
          <Button size="medium" onClick={handleClick('Medium clicked')}>
            Medium (default)
          </Button>
          <Button size="large" onClick={handleClick('Large clicked')}>
            Large
          </Button>
        </div>
      </div>
      
      {/* Sezione: Opzioni Booleane */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Boolean Options</h2>
        <p>Esempi con props booleane</p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button 
            color="primary" 
            rounded 
            onClick={handleClick('Rounded clicked')}
          >
            Rounded (true)
          </Button>
          <Button 
            color="secondary" 
            rounded={false}
            onClick={handleClick('Not rounded clicked')}
          >
            Not Rounded (false)
          </Button>
          <Button 
            color="success" 
            fullWidth 
            onClick={handleClick('Full width clicked')}
          >
            Full Width (true)
          </Button>
          <Button 
            color="danger" 
            disabled 
            onClick={handleClick('This will not trigger')}
          >
            Disabled (true)
          </Button>
        </div>
      </div>
      
      {/* Sezione: Tipi */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Button Types</h2>
        <p>Tipi HTML del pulsante</p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button type="button" onClick={handleClick('Button type clicked')}>
            Type: button (default)
          </Button>
          <Button type="submit" onClick={handleClick('Submit type clicked')}>
            Type: submit
          </Button>
          <Button type="reset" onClick={handleClick('Reset type clicked')}>
            Type: reset
          </Button>
        </div>
      </div>
      
      {/* Sezione: Combinazioni */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Combinations</h2>
        <p>Combinazioni di diverse props</p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button 
            color="primary" 
            size="large" 
            rounded 
            onClick={handleClick('Primary Large Rounded')}
          >
            Primary Large Rounded
          </Button>
          <Button 
            color="success" 
            size="small" 
            fullWidth 
            onClick={handleClick('Success Small FullWidth')}
          >
            Success Small FullWidth
          </Button>
          <Button 
            color="danger" 
            size="medium" 
            rounded 
            disabled 
            onClick={handleClick('Will not trigger')}
          >
            Danger Medium Rounded Disabled
          </Button>
        </div>
      </div>
      
      {/* Sezione: Con Icone e Contenuto Complesso */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Complex Children</h2>
        <p>Pulsanti con contenuto complesso (icone, testo, ecc.)</p>
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          marginTop: '16px'
        }}>
          <Button color="primary" onClick={handleClick('With icon')}>
            <span>📝</span> Edit
          </Button>
          <Button color="danger" onClick={handleClick('With icon')}>
            <span>🗑️</span> Delete
          </Button>
          <Button color="success" onClick={handleClick('With icon')}>
            <span>✅</span> Save
          </Button>
          <Button color="info" onClick={handleClick('Multiline')}>
            <div>
              <span>ℹ️</span>
              <span>More Info</span>
            </div>
          </Button>
        </div>
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}
      >
        <h3>Spiegazione Default Props:</h3>
        
        <h4>1. Metodi per Definire Default Props:</h4>
        
        <h5>a) Destrutturazione con Default (MODERNO - PREFERITO):</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`function Button({
  color = 'primary',  // Default: 'primary'
  size = 'medium',   // Default: 'medium'
  disabled = false   // Default: false
}) {
  // Usa le variabili direttamente
  return <button style={{ color }}>{children}</button>;
}`}
        </pre>
        
        <h5>b) defaultProps Static Property (LEGACY):</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`function Button(props) {
  return <button style={{ color: props.color }}>{props.children}</button>;
}

Button.defaultProps = {
  color: 'primary',
  size: 'medium',
  disabled: false
};

// Note: Questo metodo funziona ancora, ma non è il preferito
// per componenti funzionali moderni
`}
        </pre>
        
        <h4>2. Vantaggi Default Props:</h4>
        <ul>
          <li><strong>Flessibilità:</strong> Permette di omettere props opzionali</li>
          <li><strong>Sicurezza:</strong> Evita errori con undefined</li>
          <li><strong>Manutenibilità:</strong> Default centralizzati in un punto</li>
          <li><strong>Developer Experience:</strong> API più facile da usare</li>
          <li><strong>Backward Compatibility:</strong> Puoi aggiungere nuove props senza rompere codice esistente</li>
        </ul>
        
        <h4>3. Best Practices:</h4>
        <ul>
          <li>Usa default che hanno senso per la maggior parte dei casi d'uso</li>
          <li>Evita default props per props <strong>obbligatorie</strong></li>
          <li>Documenta quali props sono opzionali e i loro valori default</li>
          <li>Per TypeScript: <code>interface Props { color?: string; }</code></li>
          <li>Considera l'uso di <code>PropTypes</code> per validazione</li>
          <li>Non abusare dei default: se la maggior parte dei casi usa un valore diverso, forse non è un buon default</li>
        </ul>
        
        <h4>4. Quando NON usare Default Props:</h4>
        <ul>
          <li>Per props <strong>obbligatorie</strong> (meglio validazione e errore esplicito)</li>
          <li>Per props che non hanno un valore predefinito "ragionevole"</li>
          <li>Per props di tipo funzione (meglio controle manuale)</li>
          <li>Per props che dipendono da altre props</li>
          <li>Per props che dovrebbero essere sempre esplicitamente definite</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default App;
export { Button };

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Differenza tra destrutturazione e defaultProps:
 *    
 *    DESTRUTTURAZIONE CON DEFAULT:
 *    - Sintassi moderna (ES6+)
 *    - Solo per componenti funzionali
 *    - Più conciso e leggibile
 *    - Valori default sono visibili direttamente nella firma della funzione
 *    - PREFERITO per nuovo codice
 *    
 *    defaultProps (STATIC PROPERTY):
 *    - Vecchio stile (pre-Hooks)
 *    - Funziona per componenti funzionali e class-based
 *    - Default sono definiti separatamente dal componente
 *    - Utile per documentazione esplicita
 *    - Ancora valido, ma meno preferito
 * 
 * 2. Default props per funzioni:
 *    Per props di tipo funzione, NON usare default props. Invece:
 *    
 *    a) Controllo manuale:
 *       function Component({ onClick }) {
 *         const handleClick = onClick || (() => {});
 *         // ...
 *       }
 *    
 *    b) Operatore OR:
 *       const handler = onClick || noop;
 *    
 *    c) Operatore Nullish Coalescing (ES2020):
 *       const handler = onClick ?? (() => {});
 *    
 *    Il problema con i default per funzioni è che ogni render creerebbe
 *    una nuova funzione, che può causare re-render inutili.
 * 
 * 3. Valore default migliore per props senza default ragionevole:
 *    Se una prop non ha un valore predefinito "ovvio", considera:
 *    
 *    a) Rendila obbligatoria (con validazione)
 *    b) Usa null come default e gestisci il caso null
 *    c) Usa undefined e usa rendering condizionale
 *    d) Documenta chiaramente che la prop è obbligatoria
 * 
 * 4. Validazione props:
 *    Per validare il tipo delle props, puoi usare:
 *    
 *    a) PropTypes (flow static type checking):
 *       import PropTypes from 'prop-types';
 *       Button.propTypes = {
 *         color: PropTypes.oneOf(['primary', 'secondary', 'success', ...]),
 *         size: PropTypes.oneOf(['small', 'medium', 'large']),
 *         disabled: PropTypes.bool,
 *         onClick: PropTypes.func
 *       };
 *    
 *    b) TypeScript (recommended per nuovi progetti):
 *       interface ButtonProps {
 *         children: React.ReactNode;
 *         color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
 *         size?: 'small' | 'medium' | 'large';
 *         disabled?: boolean;
 *         onClick?: () => void;
 *       }
 *    
 *    La validazione aiuta a caught error early e migliora la DX.
 */
