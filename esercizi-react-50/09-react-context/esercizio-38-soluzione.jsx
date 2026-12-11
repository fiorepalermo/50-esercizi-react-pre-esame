/**
 * Esercizio 38: createContext
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: createContext(defaultValue) crea un canale di dati condivisibile:
 * un Provider lo fornisce, i componenti discendenti lo consumano via useContext.
 *
 * A cosa serve: Stato condiviso (tema, utente, carrello) senza prop drilling.
 * Il defaultValue è il fallback quando un consumer non ha Provider sopra di sé.
 *
 * Quando usarlo / Best practice: Un Context per dominio logico, file dedicato,
 * value del Provider memoizzato con useMemo (oggetti nuovi = re-render a catena).
 */

import React, { createContext, useState, useContext } from 'react';

// 1. Creazione del Context con defaultValue
// Il default viene usato SOLO da consumer senza Provider sopra di sé
const ThemeContext = createContext('light');

// Componente che CONSUMA il Context
function ThemedBox({ label }) {
  const theme = useContext(ThemeContext);
  const isDark = theme === 'dark';
  return (
    <div
      style={{
        padding: 15,
        margin: '8px 0',
        borderRadius: 6,
        background: isDark ? '#333' : '#fff',
        color: isDark ? '#fff' : '#333',
        border: '1px solid #ccc',
      }}
    >
      {label}: theme = <strong>{theme}</strong>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h1>createContext Demo</h1>

      <button onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}>
        Toggle theme inside Provider
      </button>

      {/* 2. Provider: fornisce "theme" a TUTTI i discendenti */}
      <ThemeContext.Provider value={theme}>
        {/* Questo box legge il valore del Provider (dark/light) */}
        <ThemedBox label="Dentro il Provider" />
      </ThemeContext.Provider>

      {/* 3. Consumer FUORI dal Provider: usa il defaultValue "light".
          Cambiare theme qui non ha effetto. */}
      <ThemedBox label="Fuori dal Provider (default)" />

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Struttura consigliata in progetto reale:</h4>
        <pre style={{ background: '#333', color: '#fff', padding: 10, overflowX: 'auto' }}>
{`// ThemeContext.jsx
export const ThemeContext = createContext('light');

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}`}
        </pre>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Il value del Provider: se passi un oggetto letterale { theme, setTheme },
 *   è nuovo a ogni render -> tutti i consumer re-renderizzano. useMemo lo evita.
 * - Il default è spesso null e si lancia un errore nel custom hook se manca
 *   il Provider: fail-fast invece di comportamenti silenziosi.
 */
