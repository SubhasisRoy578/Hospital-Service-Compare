import { AlertTriangle } from 'lucide-react';

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-800">
      <div className="flex items-center gap-2 font-semibold">
        <AlertTriangle size={18} /> Something went wrong
      </div>
      <p className="mt-1 text-sm">{message}</p>
    </div>
  );
}

