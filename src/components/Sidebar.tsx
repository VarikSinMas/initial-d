"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { teams } from "@/data/teams";
import { legends } from "@/data/legends";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const [pathname, setPathname] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPathname(window.location.pathname);
    }
  }, []);

  const handleNavigation = (section: string) => {
    // Si estamos en la página principal, solo hacemos scroll
    if (window.location.pathname === '/') {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Si estamos en otra página, vamos a la principal y luego hacemos scroll
      router.push(`/#${section}`);
    }
  };

  return (
    <aside className="w-full md:w-80 shrink-0 glass border-r border-white/10 p-6 md:p-8">
      <nav className="space-y-8">
        {/* Equipos Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <h2 className="text-lg font-bold text-white">Equipos</h2>
          </div>
          <ul className="space-y-2">
            {teams.map((team) => {
              const href = `/teams/${team.slug}`;
              const active = pathname === href;
              return (
                <li key={team.slug}>
                  <Link
                    href={href}
                    className={`block rounded-xl px-4 py-3 text-sm transition-all duration-300 group ${
                      active
                        ? "bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 text-white shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{team.nombre}</span>
                      {active && (
                        <div className="w-2 h-2 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
                      )}
                    </div>
                    <div className="text-xs text-white/50 mt-1">{team.zona}</div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Leyendas Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-black rounded-full flex items-center justify-center shadow-lg">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <h2 className="text-lg font-bold text-white">Leyendas</h2>
          </div>
          <ul className="space-y-2">
            {legends.map((l) => {
              const href = `/legends/${l.slug}`;
              const active = pathname === href;
              return (
                <li key={l.slug}>
                  <Link
                    href={href}
                    className={`block rounded-xl px-4 py-3 text-sm transition-all duration-300 group ${
                      active
                        ? "bg-gradient-to-r from-red-600/20 to-black/20 border border-red-600/30 text-white shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{l.nombre}</span>
                      {active && (
                        <div className="w-2 h-2 bg-gradient-to-r from-red-600 to-black rounded-full"></div>
                      )}
                    </div>
                    <div className="text-xs text-white/50 mt-1">Leyenda del Drift</div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Quick Stats */}
        <div className="pt-6 border-t border-white/10">
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text mb-2">
              {teams.length} + {legends.length}
            </div>
            <div className="text-sm text-white/50">
              Equipos y Leyendas para explorar
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button
            onClick={() => handleNavigation('equipos')}
            className="btn-primary w-full text-center py-3 text-sm glow-hover hover-lift block"
          >
            Ver Todos
          </button>
          <button
            onClick={() => handleNavigation('leyendas')}
            className="btn-secondary w-full text-center py-3 text-sm hover-lift block"
          >
            Explorar Leyendas
          </button>
        </div>
      </nav>
    </aside>
  );
}


