import { CalendarCheck } from 'lucide-react';
import { Hospital } from '../../types/healthcare';
import { formatCurrency } from '../../lib/utils';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function BookingCard({ hospital }: { hospital: Hospital }) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Book Appointment</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold text-slate-950">{formatCurrency(hospital.price)}</p>
        <p className="mt-1 text-sm text-slate-500">Starting price. Final price may depend on service details.</p>
        <div className="mt-5 grid gap-2">
          {hospital.availableSlots.map((slot) => (
            <button key={slot} className="focus-ring flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-sm hover:border-sky-300">
              {slot}
              <CalendarCheck size={16} className="text-sky-600" />
            </button>
          ))}
        </div>
        <Button className="mt-5 w-full">Confirm booking</Button>
      </CardContent>
    </Card>
  );
}

