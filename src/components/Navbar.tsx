"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Sobre Mim", href: "#sobre" },
  { label: "Timeline", href: "#timeline" },
  { label: "Skills", href: "#skills" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-black/75 backdrop-blur-md border-b border-white/[0.08] z-50">
      <nav
        aria-label="Navegação principal"
        className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center"
      >
        {/* Logo original */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          aria-label="Início"
          className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        </a>

        {/* Menu Desktop limpo como no original */}
        <div className="hidden md:flex gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Botão Menu Mobile discreto */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="md:hidden p-2 text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Dropdown Mobile */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-white/[0.08] bg-black/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
