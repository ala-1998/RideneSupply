// components/catalog/StockBadge.tsx
import { cn } from '@/lib/utils';
import { STOCK_META, type StockStatus } from '@/lib/types';

export default function StockBadge({
  status,
  qty,
  className,
}: {
  status: StockStatus;
  qty?: number;
  className?: string;
}) {
  const meta = STOCK_META[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-wide',
        meta.chip,
        className
      )}
      title={meta.short}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot, status === 'limited' && 'animate-pulse-soft')} />
      {meta.label}
      {typeof qty === 'number' && status !== 'out_of_stock' && (
        <span className="font-normal opacity-60">· {qty}</span>
      )}
    </span>
  );
}