'use client';

import { ProgressProvider } from '@bprogress/next/app';

export function Providers({ children }) {
  return (
    <ProgressProvider
      height='4px'
      color='var(--brand-500)'
      options={{ showSpinner: false }}
      shallowRouting>
      {children}
    </ProgressProvider>
  );
}
