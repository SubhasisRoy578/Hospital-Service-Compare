import Link from 'next/link';
import { ArrowRight, Building2, CalendarCheck, HeartPulse, ShieldCheck, SlidersHorizontal, Stethoscope } from 'lucide-react';
import { SmartSearchBar } from '../components/search/smart-search-bar';
import { SearchSuggestions } from '../components/search/search-suggestions';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { getPopularSearches } from '../lib/mock-api';

const categories = [
  ['Medical Test', <Stethoscope key="medical-test" size={19} />],
  ['Scan', <SlidersHorizontal key="scan" size={19} />],
  ['Surgery', <CalendarCheck key="surgery" size={19} />],
  ['Diagnosis', <ShieldCheck key="diagnosis" size={19} />],
  ['Consultation', <Building2 key="consultation" size={19} />]
];

export default async function Home() {
  const popular = await getPopularSearches();

  return (
    <main>
      <section className="container-shell section-padding">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700">
              <HeartPulse size={16} /> Healthcare services, compared clearly
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Find the right test, scan, surgery, diagnosis, or consultation.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Search healthcare services in natural language and compare nearby hospitals by price, distance, ratings, availability, facilities, and insurance.
            </p>
            <div className="mt-8">
              <SmartSearchBar />
            </div>
            <div className="mt-5">
              <p className="mb-3 text-sm font-medium text-slate-600">Popular searches</p>
              <SearchSuggestions items={popular} />
            </div>
          </div>

          <div className="surface p-4">
            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="grid gap-3">
                {categories.map(([item, icon]) => (
                  <div key={item as string} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                        {icon}
                      </span>
                      <span className="font-semibold text-slate-900">{item}</span>
                    </div>
                    <ArrowRight size={18} className="text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="container-shell section-padding">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Compare total cost', 'Clear price ranges before booking.'],
              ['Check availability', 'See slots before calling.'],
              ['Verify trust signals', 'Ratings, facilities, insurance, access.'],
              ['Book confidently', 'A smoother path from search to appointment.']
            ].map(([title, text]) => (
              <Card key={title}>
                <CardContent className="pt-5">
                  <h2 className="font-semibold text-slate-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell section-padding">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h2 className="text-3xl font-bold text-slate-950">How it works</h2>
            <p className="mt-3 text-slate-600">A simple three-step flow for healthcare decisions.</p>
          </div>
          {[
            ['1', 'Search the service', 'Type MRI near me, blood test, CT Scan, diabetes diagnosis, or any medical need.'],
            ['2', 'Compare hospitals', 'See nearest options with prices, ratings, slots, travel time, and insurance.'],
            ['3', 'Book or call', 'Open details, review facilities, and book an appointment.']
          ].map(([step, title, text]) => (
            <div key={step} className="surface p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 font-bold text-white">{step}</span>
              <h3 className="mt-5 font-semibold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white">
        <div className="container-shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">Trusted hospital network</h2>
            <p className="mt-2 text-slate-300">Designed for verified hospitals, transparent prices, and better patient access.</p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/results">Explore results</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
