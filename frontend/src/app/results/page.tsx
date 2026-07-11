'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { HospitalCard } from '../../components/hospitals/hospital-card';
import { FilterSidebar } from '../../components/hospitals/filter-sidebar';
import { MapPlaceholder } from '../../components/hospitals/map-placeholder';
import { SmartSearchBar } from '../../components/search/smart-search-bar';
import { Button } from '../../components/ui/button';
import { EmptyState } from '../../components/states/empty-state';
import { HospitalCardSkeleton } from '../../components/states/loading-skeletons';
import { searchHospitals } from '../../lib/mock-api';
import { usePlatformStore } from '../../store/use-platform-store';
import type { Hospital, SearchFilters, SortKey } from '../../types/healthcare';

const defaultFilters: SearchFilters = {
  distance: 10,
  priceRange: [0, 2000],
  hospitalType: 'All',
  rating: 0,
  emergency: false,
  open24x7: false,
  insurance: false,
  wheelchairAccessible: false
};

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const params = useSearchParams();
  const compared = usePlatformStore((state) => state.comparedHospitals);
  const sort = usePlatformStore((state) => state.sort);
  const setSort = usePlatformStore((state) => state.setSort);
  const [filters, setFilters] = useState(defaultFilters);
  const [items, setItems] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const query = useMemo(() => params.get('q') || 'MRI near me', [params]);

  useEffect(() => {
    setLoading(true);
    searchHospitals(query, filters, sort).then((results) => {
      setItems(results);
      setLoading(false);
    });
  }, [query, filters, sort]);

  return (
    <main className="container-shell py-8">
      <SmartSearchBar compact />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Results for “{query}”</h1>
          <p className="mt-1 text-sm text-slate-600">Compare hospitals by service availability, not just hospital names.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
            {['Best Value', 'Cheapest', 'Nearest', 'Highest Rated', 'Earliest Appointment'].map((item) => <option key={item}>{item}</option>)}
          </select>
          <Button asChild variant="secondary">
            <Link href="/compare">Compare ({compared.length})</Link>
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar filters={filters} onChange={setFilters} />
        <div className="space-y-5">
          <MapPlaceholder hospitals={items} />
          {loading ? (
            <div className="grid gap-4"><HospitalCardSkeleton /><HospitalCardSkeleton /><HospitalCardSkeleton /></div>
          ) : items.length ? (
            <div className="grid gap-4">{items.map((hospital) => <HospitalCard key={hospital.id} hospital={hospital} />)}</div>
          ) : (
            <EmptyState title="No hospitals found" description="Try a wider distance, lower rating, or different healthcare service." />
          )}
        </div>
      </div>
    </main>
  );
}

function ResultsSkeleton() {
  return <main className="container-shell py-8"><HospitalCardSkeleton /></main>;
}

