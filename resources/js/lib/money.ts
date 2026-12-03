const FORMAT = new Intl.NumberFormat('fr-CA', {
    style: 'currency',
    currency: 'CAD',
});

/** Les montants circulent en centimes entiers, l affichage est le seul endroit qui divise. */
export function formatCents(cents: number): string {
    return FORMAT.format(cents / 100);
}

/** Valeur d un champ de saisie en dollars, a partir du montant stocke en centimes. */
export function centsToInput(cents: number): string {
    return (cents / 100).toFixed(2);
}
