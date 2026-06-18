import type { ReactNode } from 'react';

export function Panel({ children }: { readonly children: ReactNode }): JSX.Element {
  return <section className="panel">{children}</section>;
}

