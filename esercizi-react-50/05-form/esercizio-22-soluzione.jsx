/**
 * Esercizio 22: Form Radio
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Gruppo di radio per scelta singola mutuamente esclusiva, controllati
 * con checked={selected === value} e stesso name.
 *
 * A cosa serve: Scelte esclusive (piani, metodi di pagamento) sincronizzate
 * con React: lo stato è un singolo valore.
 *
 * Quando usarlo / Best practice: Stesso name per il gruppo, checked per
 * controllare, stato = valore singolo. Radio per poche opzioni, select per tante.
 */

import React, { useState } from 'react';

const PLANS = [
  { id: 'free', name: 'Free', price: 0 },
  { id: 'pro', name: 'Pro', price: 9.99 },
  { id: 'enterprise', name: 'Enterprise', price: 49.99 },
];

function App() {
  // Stato = singolo valore: l'id del piano selezionato
  const [selectedPlan, setSelectedPlan] = useState('');

  const plan = PLANS.find((p) => p.id === selectedPlan);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Piano selezionato: ${plan.name} - $${plan.price}/mese`);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Choose your plan</h2>

      <form onSubmit={handleSubmit}>
        {PLANS.map((p) => (
          <label key={p.id} style={{ display: 'block', marginBottom: 8 }}>
            {/* stesso name per tutti: gruppo mutuamente esclusivo.
                checked={selected === value}: React decide chi è selezionato. */}
            <input
              type="radio"
              name="plan"
              value={p.id}
              checked={selectedPlan === p.id}
              onChange={(e) => setSelectedPlan(e.target.value)}
            />{' '}
            {p.name} — ${p.price}/month
          </label>
        ))}

        {plan && (
          <p style={{ background: '#d4edda', padding: 10 }}>
            Selected: <strong>{plan.name}</strong> at ${plan.price}/month
          </p>
        )}

        <button type="submit" disabled={!plan}>
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Il name HTML raggruppa i radio a livello DOM, ma con componenti controllati
 *   è il confronto checked={selected === value} a decidere la selezione.
 * - Lo stato è un singolo valore: non serve un array come per i checkbox.
 */
