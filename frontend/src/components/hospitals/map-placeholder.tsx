import { MapPinned } from 'lucide-react';
import { Hospital } from '../../types/healthcare';

export function MapPlaceholder({ hospitals }: { hospitals: Hospital[] }) {
  return (
    <section className="surface overflow-hidden" aria-label="Map showing nearby hospitals">
      <div className="relative h-80 bg-[linear-gradient(135deg,#e0f2fe_0%,#f8fafc_45%,#dcfce7_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(2,132,199,.16),transparent_25%),radial-gradient(circle_at_80%_65%,rgba(14,165,233,.18),transparent_20%)]" />
        <div className="absolute left-6 top-6 rounded-2xl bg-white/90 p-4 shadow-sm backdrop-blur">
          <div className="flex items-center gap-2 font-semibold text-slate-950">
            <MapPinned size={18} className="text-sky-600" /> Map preview
          </div>
          <p className="mt-1 text-sm text-slate-600">Google Maps layer connects through the backend.</p>
        </div>
        {hospitals.slice(0, 5).map((hospital, index) => (
          <div
            key={hospital.id}
            className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-soft ring-4 ring-white"
            style={{ left: `${18 + index * 15}%`, top: `${58 - index * 8}%` }}
            title={hospital.name}
          >
            {index + 1}
          </div>
        ))}
      </div>
    </section>
  );
}

