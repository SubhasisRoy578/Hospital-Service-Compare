import { Star } from 'lucide-react';

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800">
      <Star size={15} className="fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {count ? <span className="font-normal text-slate-500">({count.toLocaleString()})</span> : null}
    </span>
  );
}

