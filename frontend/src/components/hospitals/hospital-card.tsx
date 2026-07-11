'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, HeartPulse, MapPin, ShieldCheck, Timer, WalletCards } from 'lucide-react';
import { Hospital } from '../../types/healthcare';
import { formatCurrency } from '../../lib/utils';
import { usePlatformStore } from '../../store/use-platform-store';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { AvailabilityBadge } from './availability-badge';
import { Rating } from './rating';

export function HospitalCard({ hospital }: { hospital: Hospital }) {
  const compared = usePlatformStore((state) => state.comparedHospitals.some((item) => item.id === hospital.id));
  const toggleCompare = usePlatformStore((state) => state.toggleCompare);

  return (
    <Card className="overflow-hidden transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="grid gap-4 p-4 md:grid-cols-[180px_1fr]">
        <div className="relative h-44 overflow-hidden rounded-xl md:h-full">
          <Image src={hospital.image} alt={`${hospital.name} building`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 180px" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/hospitals/${hospital.id}`} className="text-lg font-semibold text-slate-950 hover:text-sky-700">
                  {hospital.name}
                </Link>
                <AvailabilityBadge isOpen={hospital.isOpen} />
              </div>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                <MapPin size={15} /> {hospital.distanceKm} km away · {hospital.address}
              </p>
            </div>
            <Rating value={hospital.rating} count={hospital.reviewCount} />
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
            <span className="flex items-center gap-2"><WalletCards size={16} /> {formatCurrency(hospital.price)}</span>
            <span className="flex items-center gap-2"><Clock size={16} /> {hospital.availableSlots[0]}</span>
            <span className="flex items-center gap-2"><Timer size={16} /> {hospital.estimatedTravelTime}</span>
            <span className="flex items-center gap-2"><ShieldCheck size={16} /> Insurance</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {hospital.services.slice(0, 4).map((service) => (
              <Badge key={service} tone="slate">{service}</Badge>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Checkbox checked={compared} onChange={() => toggleCompare(hospital)} aria-label={`Compare ${hospital.name}`} />
              Compare
            </label>
            <div className="flex gap-2">
              <Button asChild variant="secondary">
                <Link href={`/hospitals/${hospital.id}`}>View details</Link>
              </Button>
              <Button>
                <HeartPulse size={17} /> Book now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

