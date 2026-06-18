import type { ReactNode } from 'react';

export function Badge({ children }: { readonly children: ReactNode }): JSX.Element {
  return <span className="badge">{children}</span>;
}

