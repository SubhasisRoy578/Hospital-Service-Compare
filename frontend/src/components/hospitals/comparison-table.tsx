import { Hospital } from '../../types/healthcare';
import { formatCurrency } from '../../lib/utils';

export function ComparisonTable({ hospitals }: { hospitals: Hospital[] }) {
  const rows = [
    ['Price', (hospital: Hospital) => formatCurrency(hospital.price)],
    ['Distance', (hospital: Hospital) => `${hospital.distanceKm} km`],
    ['Rating', (hospital: Hospital) => hospital.rating.toFixed(1)],
    ['Waiting Time', (hospital: Hospital) => hospital.waitingTime],
    ['Available Slots', (hospital: Hospital) => hospital.availableSlots.join(', ')],
    ['Facilities', (hospital: Hospital) => hospital.facilities.join(', ')],
    ['Insurance', (hospital: Hospital) => hospital.insuranceAccepted.join(', ') || 'Not listed'],
    ['Services', (hospital: Hospital) => hospital.services.join(', ')],
    ['Equipment', (hospital: Hospital) => hospital.equipment.join(', ')]
  ] as const;

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-4 text-left font-semibold text-slate-700">Compare</th>
            {hospitals.map((hospital) => (
              <th key={hospital.id} className="min-w-56 px-4 py-4 text-left font-semibold text-slate-950">{hospital.name}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(([label, read]) => (
            <tr key={label}>
              <td className="bg-slate-50 px-4 py-4 font-medium text-slate-700">{label}</td>
              {hospitals.map((hospital) => (
                <td key={hospital.id} className="px-4 py-4 text-slate-600">{read(hospital)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

