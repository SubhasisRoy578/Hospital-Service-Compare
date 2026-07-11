import { formatCurrency } from '../../lib/utils';
import { Card, CardContent } from '../ui/card';

export function PriceCard({ label, value, note }: { label: string; value: number | string; note: string }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-bold text-slate-950">{typeof value === 'number' ? formatCurrency(value) : value}</p>
        <p className="mt-1 text-xs text-slate-500">{note}</p>
      </CardContent>
    </Card>
  );
}

