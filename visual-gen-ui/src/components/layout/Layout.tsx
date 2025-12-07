import React, { type ReactNode } from 'react';
import { Navbar } from './Navbar';

export const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="container animate-fade-in" style={{ paddingBottom: 'var(--space-12)', paddingTop: 'var(--space-8)' }}>
        {children}
      </main>
    </>
  );
};
