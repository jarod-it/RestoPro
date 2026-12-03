import { cn } from '@/lib/utils';

const LOW_STOCK_THRESHOLD = 5;

/** Pastille d etat: la couleur se lit avant le chiffre. */
export default function StockBadge({ quantity }: { quantity: number }) {
    const tone =
        quantity === 0
            ? 'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-400/20'
            : quantity <= LOW_STOCK_THRESHOLD
              ? 'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-400/20'
              : 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-400/20';

    const label =
        quantity === 0
            ? 'Rupture'
            : quantity <= LOW_STOCK_THRESHOLD
              ? 'Stock faible'
              : 'En stock';

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                tone,
            )}
        >
            {label}
        </span>
    );
}
