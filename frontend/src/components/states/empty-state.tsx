import { SearchX } from 'lucide-react';
import { Button } from '../ui/button';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <SearchX className="mx-auto text-slate-400" size={36} />
      <h2 className="mt-4 text-lg font-semibold text-slate-950">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{description}</p>
      <Button className="mt-5" variant="secondary">Reset search</Button>
    </div>
  );
}

