# Esercizio 08: Props Default

## Spiegazione dell'argomento

### Cos'è Props Default
**Props Default** (o **Default Props**) è il meccanismo che permette di definire **valori predefiniti** per le props di un componente React. Quando una prop non viene fornita, React userà automaticamente il valore predefinito.

```jsx
// Definizione default props
function Button({ color, size = 'medium' }) {
  return <button style={{ color, fontSize: size }}>{children}</button>;
}

// Oppure con componente.class.defaultProps (vecchio stile)
Button.defaultProps = {
  size: 'medium'
};
```

### A cosa serve e perché si usa
Props Default serve a:
- **Rendere le props opzionali**: non tutti i componenti devono fornire tutte le props
- **Prevenire errori**: evitare `undefined` quando una prop non viene passata
- **Migliorare la developer experience**: componenti più facili da usare
- **Mantenere la retrocompatibilità**: aggiungere nuove props senza rompere il codice esistente
- **Centralizzare i default**: avere un'unica fonte di verità per i valori predefiniti

Rispetto ad altre soluzioni:
- **Destrutturazione con default**: Più moderno, ma solo per componenti funzionali
- **Controlli manuali**: Più verboso, meno mantenibile
- **State locale**: Non appropriato per valori che non cambiano

### Quando usarlo / Best practice
- **Quando**: Usa default props per props opzionali che hanno un valore ragionevole di default
- **Best Practice**:
  - Usa valori che hanno senso per la maggior parte dei casi d'uso
  - Evita default props per props **obbligatorie** (meglio validazione)
  - Usa `null` o `undefined` come default solo se appropriato
  - Documenta quali props sono opzionali e i loro valori default
  - Per TypeScript, usa `?:` per props opzionali con default
  - Considera l'uso di `PropTypes` per validazione aggiuntiva

## Metodi per Definire Default Props

### 1. Destrutturazione con Default (ES6+)
```jsx
function Component({ prop1 = 'default', prop2 = 42 }) {
  return <div>{prop1} - {prop2}</div>;
}
```

### 2. `defaultProps` Static Property (Legacy)
```jsx
function Component(props) {
  return <div>{props.prop1} - {props.prop2}</div>;
}

Component.defaultProps = {
  prop1: 'default',
  prop2: 42
};
```

### 3. Default con Destrutturazione Annidata
```jsx
function Component({ 
  user: { name = 'Anonymous', age = 18 } = {}
}) {
  return <div>{name} - {age}</div>;
}
```

## Traccia dell'Esercizio

Crea un componente `Button` configurabile con props default per tutti i parametri.

### Requisiti:
1. Crea un componente `Button` che renderizzi un pulsante HTML
2. Il componente deve accettare queste props:
   - `children` (React.ReactNode): testo/content del pulsante
   - `onClick` (function): handler per il click (nessun default)
   - `type` (string): tipo del pulsante ('button', 'submit', 'reset') - default: 'button'
   - `color` (string): colore del pulsante ('primary', 'secondary', 'success', 'danger', 'warning', 'info') - default: 'primary'
   - `size` (string): dimensione ('small', 'medium', 'large') - default: 'medium'
   - `disabled` (boolean): se il pulsante è disabilitato - default: false
   - `rounded` (boolean): se il pulsante ha bordi arrotondati - default: false
   - `fullWidth` (boolean): se il pulsante occupa tutto lo spazio disponibile - default: false
3. Usa **solo la sintassi di destrutturazione con default** per definire i valori predefiniti
4. Implementa la logica per applicare stili diversi in base alle props
5. Crea un componente `App` che mostri diversi esempi di button con diverse configurazioni

### Suggerimenti:
- Usa un oggetto per mappare i colori ai valori hex o rgb
- Usa un oggetto per mappare le dimensioni ai valori di padding
- Applica gli stili inline usando la prop `style`
- Non dimenticare di gestire lo stato `disabled` del pulsante
- Usa `borderRadius` per i bordi arrotondati

### Esempio di mappatura colori:
```jsx
const colorMap = {
  primary: '#007bff',
  secondary: '#6c757d',
  success: '#28a745',
  danger: '#dc3545',
  warning: '#ffc107',
  info: '#17a2b8'
};
```

### Domande di riflessione:
1. Qual è la differenza tra definire default props con destrutturazione vs `defaultProps`?
2. Quando è meglio NON usare default props?
3. Come gestire default props per props di tipo funzione?
4. Qual è il valore default migliore per una prop che non ha un valore predefinito ragionevole?
5. Come validare che le props ricevente siano del tipo corretto?
