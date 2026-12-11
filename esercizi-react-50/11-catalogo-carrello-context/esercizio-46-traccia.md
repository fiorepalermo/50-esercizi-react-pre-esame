# Esercizio 46: CartContext

## Spiegazione dell'argomento

### Cos'è un CartContext
Il **CartContext** è un Context che possiede lo stato del carrello (array di prodotti con quantità) e le azioni per modificarlo: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`. Il Provider lo espone a tutta l'app.

### A cosa serve e perché si usa
Il carrello serve a componenti distanti (card prodotto nella pagina catalogo, badge nell'header, pagina checkout): via Context niente prop drilling. Struttura tipica: file dedicato con createContext + Provider + custom hook useCart.

### Quando usarlo / Best practice
- Struttura item: { product, quantity } — mai duplicare i dati del prodotto
- Azioni come funzioni nel value, memoizzate con useMemo
- Deriva totali con reduce (non salvarli nello stato)

## Traccia dell'Esercizio

Crea CartContext completo: Provider con stato items, funzioni addToCart/removeFromCart/updateQuantity/clearCart, custom hook useCart, badge nel header.

### Requisiti:
1. createContext + CartProvider + useCart
2. Stato items = [{ product, quantity }]
3. Quattro azioni immutabili
4. Header che mostra il numero di articoli via useCart

### Domande di riflessione:
1. Perché non salvare i totali nello stato?
2. Perché memoizzare il value del Provider?
