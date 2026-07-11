import { SmartSearchBar } from '../../components/search/smart-search-bar';
import { SearchSuggestions } from '../../components/search/search-suggestions';
import { getPopularSearches, getServices } from '../../lib/mock-api';
import { Badge } from '../../components/ui/badge';

export default async function SearchPage() {
  const [popular, services] = await Promise.all([getPopularSearches(), getServices()]);

  return (
    <main className="container-shell section-padding">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">Search healthcare services</h1>
        <p className="mt-4 text-lg text-slate-600">Use natural language. Search for services, not hospital names.</p>
      </div>
      <div className="mx-auto mt-8 max-w-5xl">
        <SmartSearchBar />
      </div>
      <div className="mx-auto mt-6 max-w-5xl">
        <SearchSuggestions items={popular} />
      </div>
      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div key={service.id} className="surface p-5">
            <Badge tone="blue">{service.category}</Badge>
            <h2 className="mt-4 font-semibold text-slate-950">{service.name}</h2>
            <p className="mt-2 text-sm text-slate-600">Supports searches like {service.keywords.slice(0, 2).join(' or ')}.</p>
          </div>
        ))}
      </section>
    </main>
  );
}

