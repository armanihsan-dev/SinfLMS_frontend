import { cn } from '@/lib/utils';
import { LoaderIcon } from 'lucide-react';

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn('animate-spin size-10', className)}
      {...props}
    />
  );
}

export { Spinner };
