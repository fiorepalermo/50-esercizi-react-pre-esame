# Esercizio 43: Filtro Combinato (ricerca + categorie)

## Spiegazione dell'argomento

### Cos'è il filtro combinato
Applicare **più criteri contemporaneamente**: testo di ricerca (match sul nome) e categorie selezionate (match sull'appartenenza). I criteri si combinano con logica AND, concatenando i `.filter()`.

### A cosa serve e perché si usa
È il comportamento atteso in qualsiasi e-commerce: cercare "lap" tra le sole categorie selezionate. Concatenare filtri (`filter(a).filter(b)`) mantiene ogni criterio in una riga leggibile e indipendente.

### Quando usarlo / Best practice
- Ogni criterio = un filter indipendente, poi concatenali
- Testo vuoto / array vuoto = criterio non attivo (pass-through)
- useMemo se il filtraggio è costoso o la lista è grande

## Traccia dell'Esercizio

Estendi il filtro delle categorie con una ricerca testuale: mostra solo i prodotti che corrispondono sia al testo sia alle categorie selezionate.

### Requisiti:
1. Input di ricerca (case-insensitive, sul nome)
2. Checkbox categorie (come es. 42)
3. Filtri combinati con AND
4. Conteggio risultati

### Domande di riflessione:
1. Perché concatenare filter invece di un if complesso?
2. Come mostrare quali filtri sono attivi?
