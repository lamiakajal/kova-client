import { LogoMark } from '@/components/brand/logo';
import { Container } from '@/components/ui/container';

/**
 * Shared frame for every loading.tsx. The minimum height keeps the footer below the fold
 * while data loads, so it never flashes before the page content.
 */
export function RouteLoading({
  label = 'Loading',
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[80vh]" aria-busy="true" aria-live="polite">
      <Container className="py-10 sm:py-14">
        <div className="mb-8 flex items-center gap-3 text-sm text-muted">
          <LogoMark className="size-7" />
          <span>{label}</span>
        </div>
        {children}
      </Container>
      <span className="sr-only">{label}</span>
    </div>
  );
}
