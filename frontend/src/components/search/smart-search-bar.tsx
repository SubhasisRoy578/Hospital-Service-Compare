'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { MapPin, Search, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { usePlatformStore } from '../../store/use-platform-store';

type FormValues = {
  query: string;
  location: string;
};

export function SmartSearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const setQuery = usePlatformStore((state) => state.setQuery);
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { query: 'MRI near me', location: '' }
  });

  function onSubmit(values: FormValues) {
    const query = values.location ? `${values.query} in ${values.location}` : values.query;
    setQuery(query);
    router.push(`/results?q=${encodeURIComponent(query)}`);
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft"
      aria-label="Search healthcare services"
    >
      <div className={compact ? 'grid gap-3 md:grid-cols-[1fr_1fr_auto]' : 'grid gap-3 lg:grid-cols-[1.3fr_1fr_auto]'}>
        <label className="relative">
          <span className="sr-only">Healthcare service</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input className="pl-10" placeholder="Search MRI near me, blood test, kidney stone surgery..." {...register('query', { required: true })} />
        </label>
        <label className="relative">
          <span className="sr-only">Location</span>
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input className="pl-10" placeholder="Your city, area, or current location" {...register('location')} />
        </label>
        <Button type="submit" size="lg">
          <Sparkles size={18} /> Find care
        </Button>
      </div>
    </motion.form>
  );
}

