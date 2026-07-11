'use client';

import Link from 'next/link';
import { ComparisonTable } from '../../components/hospitals/comparison-table';
import { Button } from '../../components/ui/button';
import { EmptyState } from '../../components/states/empty-state';
import { usePlatformStore } from '../../store/use-platform-store';

export default function ComparePage() {
  const hospitals = usePlatformStore((state) => state.comparedHospitals);
  const clearCompare = usePlatformStore((state) => state.clearCompare);

  return (
    <main className="container-shell section-padding">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Compare hospitals</h1>
          <p className="mt-2 text-slate-600">Compare prices, distance, waiting time, slots, facilities, insurance, services, and equipment.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="secondary"><Link href="/results">Add hospitals</Link></Button>
          <Button variant="ghost" onClick={clearCompare}>Clear</Button>
        </div>
      </div>
      <div className="mt-8">
        {hospitals.length ? <ComparisonTable hospitals={hospitals} /> : <EmptyState title="No hospitals selected" description="Go to search results and tick Compare on hospitals you want to review side by side." />}
      </div>
    </main>
  );
}

