'use client';

import { SearchFilters } from '../../types/healthcare';
import { Checkbox } from '../ui/checkbox';
import { Input } from '../ui/input';

type Props = {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
};

export function FilterSidebar({ filters, onChange }: Props) {
  function update(next: Partial<SearchFilters>) {
    onChange({ ...filters, ...next });
  }

  return (
    <aside className="surface h-fit p-5">
      <h2 className="font-semibold text-slate-950">Filters</h2>
      <div className="mt-5 grid gap-5">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Distance up to {filters.distance} km
          <input type="range" min="1" max="20" value={filters.distance} onChange={(event) => update({ distance: Number(event.target.value) })} />
        </label>
        <div className="grid gap-2">
          <p className="text-sm font-medium text-slate-700">Price range</p>
          <div className="grid grid-cols-2 gap-2">
            <Input type="number" value={filters.priceRange[0]} onChange={(event) => update({ priceRange: [Number(event.target.value), filters.priceRange[1]] })} />
            <Input type="number" value={filters.priceRange[1]} onChange={(event) => update({ priceRange: [filters.priceRange[0], Number(event.target.value)] })} />
          </div>
        </div>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Hospital type
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3" value={filters.hospitalType} onChange={(event) => update({ hospitalType: event.target.value })}>
            {['All', 'Multi-specialty', 'Diagnostics', 'Specialty Clinic', 'Surgical Center'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Minimum rating
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3" value={filters.rating} onChange={(event) => update({ rating: Number(event.target.value) })}>
            {[0, 4, 4.3, 4.5, 4.8].map((item) => <option key={item} value={item}>{item || 'Any'}</option>)}
          </select>
        </label>
        {[
          ['emergency', 'Emergency'],
          ['open24x7', '24x7'],
          ['insurance', 'Insurance'],
          ['wheelchairAccessible', 'Wheelchair accessible']
        ].map(([key, label]) => (
          <label key={key} className="flex items-center gap-2 text-sm text-slate-700">
            <Checkbox checked={Boolean(filters[key as keyof SearchFilters])} onChange={(event) => update({ [key]: event.currentTarget.checked } as Partial<SearchFilters>)} />
            {label}
          </label>
        ))}
      </div>
    </aside>
  );
}

