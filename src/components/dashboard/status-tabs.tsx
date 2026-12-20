import Link from 'next/link';
import { cn } from '@/lib/utils';

interface StatusTabsProps {
  basePath: string;
  current?: string;
  tabs: { value: string; label: string; count?: number }[];
}

/** Link-based filter tabs, so the filter lives in the URL and works without JavaScript. */
export function StatusTabs({ basePath, current, tabs }: StatusTabsProps) {
  return (
    <nav aria-label="Filter by status" className="-mx-4 mb-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex gap-2">
        {tabs.map((tab) => {
          const active = (current ?? '') === tab.value;
          return (
            <li key={tab.value || 'all'} className="shrink-0">
              <Link
                href={
                  tab.value
                    ? `${basePath}${basePath.includes('?') ? '&' : '?'}status=${tab.value}`
                    : basePath
                }
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                  active
                    ? 'border-primary bg-primary text-primary-fg'
                    : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink',
                )}
              >
                {tab.label}
                {tab.count !== undefined && <span className="text-xs opacity-70">{tab.count}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
