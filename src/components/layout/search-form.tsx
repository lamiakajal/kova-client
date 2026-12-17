'use client';

import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { cn } from '@/lib/utils';

interface SearchFormProps {
  className?: string;
  autoFocus?: boolean;
  onSubmitted?: () => void;
}

export function SearchForm({ className, autoFocus, onSubmitted }: SearchFormProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/listings?search=${encodeURIComponent(term)}` : '/listings');
    onSubmitted?.();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative w-full', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoFocus={autoFocus}
        placeholder="Search listings"
        aria-label="Search listings"
        className="h-10 w-full rounded-full border border-line bg-subtle pr-4 pl-10 text-sm text-ink transition-colors placeholder:text-muted focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-focus/30 focus-visible:outline-none"
      />
    </form>
  );
}
