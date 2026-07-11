import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="font-semibold text-slate-950">CareCompare</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">A healthcare service discovery platform for comparing care, prices, availability, and hospital quality.</p>
        </div>
        {[
          ['Product', ['Search', 'Compare', 'Dashboard']],
          ['Care', ['Tests', 'Scans', 'Surgeries']],
          ['Trust', ['Security', 'Privacy', 'Support']]
        ].map(([title, items]) => (
          <div key={title as string}>
            <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
            <div className="mt-3 grid gap-2 text-sm text-slate-600">
              {(items as string[]).map((item) => (
                <Link key={item} href="/search" className="hover:text-sky-700">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}

