import Link from 'next/link';
import { Badge } from '../ui/badge';

export function SearchSuggestions({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Popular healthcare searches">
      {items.map((item) => (
        <Link key={item} href={`/results?q=${encodeURIComponent(item)}`}>
          <Badge tone="blue" className="transition hover:bg-sky-100">
            {item}
          </Badge>
        </Link>
      ))}
    </div>
  );
}

