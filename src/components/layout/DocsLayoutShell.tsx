"use client";

import { useState } from "react";
import { Header } from "~/components/layout/Header";
import { Sidebar } from "~/components/layout/Sidebar";

interface DocsLayoutShellProps {
  children: React.ReactNode;
}

export function DocsLayoutShell({ children }: DocsLayoutShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState("");

  return (
    <div className="min-h-screen bg-primary">
      <Header
        isMenuOpen={sidebarOpen}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="mx-auto flex max-w-[1600px] pt-16">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filter={sidebarFilter}
          onFilterChange={setSidebarFilter}
        />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
