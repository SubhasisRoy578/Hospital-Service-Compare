import Image from 'next/image';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BookingCard } from '../../../components/hospitals/booking-card';
import { MapPlaceholder } from '../../../components/hospitals/map-placeholder';
import { PriceCard } from '../../../components/hospitals/price-card';
import { Rating } from '../../../components/hospitals/rating';
import { Badge } from '../../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { getHospitalById } from '../../../lib/mock-api';
import { formatCurrency } from '../../../lib/utils';

export default async function HospitalDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const hospital = await getHospitalById(id);

  return (
    <main className="container-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="surface overflow-hidden">
            <div className="relative h-72">
              <Image src={hospital.image} alt={`${hospital.name} gallery`} fill className="object-cover" priority />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-950">{hospital.name}</h1>
                  <p className="mt-2 flex items-center gap-2 text-slate-600"><MapPin size={17} /> {hospital.address}</p>
                </div>
                <Rating value={hospital.rating} count={hospital.reviewCount} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge tone="blue">{hospital.type}</Badge>
                <Badge tone={hospital.open24x7 ? 'green' : 'slate'}>{hospital.open24x7 ? '24x7' : 'Limited hours'}</Badge>
                <Badge tone="green">Wheelchair accessible</Badge>
              </div>
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-3">
            <PriceCard label="Starting price" value={hospital.price} note="For matching services" />
            <PriceCard label="Distance" value={`${hospital.distanceKm} km`} note={hospital.estimatedTravelTime} />
            <PriceCard label="Wait time" value={hospital.waitingTime} note="Estimated check-in wait" />
          </div>

          <MapPlaceholder hospitals={[hospital]} />

          <section className="grid gap-4 md:grid-cols-2">
            {[
              ['Departments', hospital.departments],
              ['Available tests', hospital.services.filter((item) => item.includes('Test') || item.includes('Scan') || item.includes('X-Ray'))],
              ['Available surgeries', hospital.services.filter((item) => item.includes('Surgery') || item.includes('Operation'))],
              ['Available diagnoses', hospital.services.filter((item) => item.includes('Diagnosis') || item.includes('Checkup'))]
            ].map(([title, items]) => (
              <Card key={title as string}>
                <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {(items as string[]).map((item) => <Badge key={item} tone="slate">{item}</Badge>)}
                </CardContent>
              </Card>
            ))}
          </section>

          <Card>
            <CardHeader><CardTitle>Pricing table</CardTitle></CardHeader>
            <CardContent>
              <div className="divide-y divide-slate-100">
                {hospital.services.map((service, index) => (
                  <div key={service} className="flex items-center justify-between py-3 text-sm">
                    <span className="font-medium text-slate-700">{service}</span>
                    <span className="font-semibold text-slate-950">{formatCurrency(hospital.price + index * 35)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <section className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Doctors</CardTitle></CardHeader>
              <CardContent className="grid gap-3">
                {hospital.doctors.map((doctor) => (
                  <div key={doctor.name} className="rounded-xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-950">{doctor.name}</p>
                    <p className="text-sm text-slate-600">{doctor.specialty} · {doctor.experience}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Reviews</CardTitle></CardHeader>
              <CardContent className="grid gap-3 text-sm text-slate-600">
                <p>Clean facility, transparent pricing, and fast report delivery.</p>
                <p>Appointment process was smooth and staff explained the next steps clearly.</p>
              </CardContent>
            </Card>
          </section>
        </div>
        <aside className="space-y-4">
          <Card>
            <CardContent className="grid gap-3 pt-5 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Phone size={17} /> +1 555 010 1000</p>
              <p className="flex items-center gap-2"><ShieldCheck size={17} /> Insurance: {hospital.insuranceAccepted.join(', ')}</p>
            </CardContent>
          </Card>
          <BookingCard hospital={hospital} />
        </aside>
      </div>
    </main>
  );
}

