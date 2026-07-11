'use client';

import { CheckCircle2 } from 'lucide-react';

export function NotificationToast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-soft">
      <CheckCircle2 size={18} className="text-emerald-600" />
      {message}
    </div>
  );
}

