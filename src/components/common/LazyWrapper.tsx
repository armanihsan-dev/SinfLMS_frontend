//  src/components/common/lazyWrapper.tsx

import React, { Suspense } from 'react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export function LazyWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>;
}
