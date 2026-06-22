"use client";

import { useState } from "react";
import { Header } from "~/components/layout/Header";

interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-primary">
      <Header
        isMenuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen(!menuOpen)}
      />
      <main className="pt-16">{children}</main>
    </div>
  );
}
