// @ts-nocheck
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Search, LayoutGrid, Menu, X } from "lucide-react";
import { MODULES } from "@/lib/module-switch";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/control-panel")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Control Panel — Software Vala" },
      { name: "description", content: "Open any Software Vala workspace: Boss, CEO, Vala AI, managers and dashboards." },
      { property: "og:title", content: "Control Panel — Software Vala" },
      { property: "og:description", content: "Open any Software Vala workspace from one control panel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ControlPanel,
});

const Q_KEY = "cp:q";
const SCROLL_KEY = "cp:scroll";
const ACTIVE_MODULE_KEY = "cp:active-module";

function ControlPanel() {
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState(() => {
    try { return sessionStorage.getItem(Q_KEY) ?? ""; } catch { return ""; }
  });

  // Restore scroll position exactly where the user left the panel.
  useEffect(() => {
    try {
      const y = Number(sessionStorage.getItem(SCROLL_KEY) ?? "0");
      if (y) requestAnimationFrame(() => listRef.current?.scrollTo({ top: y }));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { sessionStorage.setItem(Q_KEY, q); } catch { /* ignore */ }
  }, [q]);

  const persistScroll = () => {
    try { sessionStorage.setItem(SCROLL_KEY, String(listRef.current?.scrollTop ?? 0)); } catch { /* ignore */ }
  };

  const needle = q.trim().toLowerCase();
  const items = needle
    ? MODULES.filter((m) => m.label.toLowerCase().includes(needle) || m.path.toLowerCase().includes(needle))
    : MODULES;

  const open = (path: string) => {
    setMobileOpen(false);
    persistScroll();
    const module = MODULES.find((item) => item.path === path);
    try {
      if (module) sessionStorage.setItem(ACTIVE_MODULE_KEY, JSON.stringify(module));
    } catch { /* ignore */ }
    navigate({ href: path });
  };

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Control Panel sidebar — the ONLY sidebar on this screen */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex items-center gap-2.5 border-b border-border px-5 pb-4 pt-5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-sidebar-accent text-sidebar-primary">
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="hidden min-w-0 sm:block">
            <div className="truncate text-sm font-bold leading-tight tracking-tight">Software Vala™</div>
            <div className="truncate text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Control Panel</div>
          </div>
        </div>
        <div ref={listRef} onScroll={persistScroll} className="flex-1 space-y-1 overflow-y-auto p-3">
          {items.map((m) => (
            <button
              key={m.path}
              onClick={() => open(m.path)}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-sidebar-foreground/80 transition hover:bg-white/5 hover:text-foreground"
            >
              <span className="truncate text-[10px] sm:text-sm">{m.label}</span>
            </button>
          ))}
          {items.length === 0 && (
            <div className="px-3 py-4 text-xs text-muted-foreground">No module matches “{q}”.</div>
          )}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur lg:px-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen(true)}
            aria-label="Open module sidebar"
            aria-expanded={mobileOpen}
            className="md:hidden"
          >
            <Menu className="h-4 w-4" />
          </Button>
          <LayoutGrid className="h-4 w-4 text-brand" />
          <h1 className="text-sm font-semibold">Control Panel</h1>
          <div className="relative ml-auto w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search modules…"
              className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>
        </header>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Module sidebar">
            <Button
              variant="ghost"
              className="absolute inset-0 h-full w-full rounded-none bg-background/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-label="Close module sidebar"
            />
            <aside className="absolute inset-y-0 left-0 z-10 flex w-[288px] max-w-[88vw] flex-col border-r border-border bg-sidebar text-sidebar-foreground shadow-xl">
              <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-sidebar-accent text-sidebar-primary">
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">Software Vala</div>
                  <div className="text-xs text-muted-foreground">Control Panel</div>
                </div>
                <Button variant="outline" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close module sidebar">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <nav aria-label="Available modules" className="min-h-0 flex-1 overflow-y-auto p-3">
                <div className="space-y-1">
                  {items.map((m) => (
                    <button
                      key={m.path}
                      onClick={() => open(m.path)}
                      className="flex min-h-10 w-full items-center rounded-md px-3 py-2 text-left text-sm text-sidebar-foreground/85 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    >
                      <span className="truncate">{m.label}</span>
                    </button>
                  ))}
                  {items.length === 0 && (
                    <div className="px-3 py-4 text-sm text-muted-foreground">No module matches “{q}”.</div>
                  )}
                </div>
              </nav>
            </aside>
          </div>
        )}

        <main className="flex-1 px-4 py-6 lg:px-6">
          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((m) => (
              <button
                key={m.path}
                onClick={() => open(m.path)}
                className="btn-3d group rounded-xl border border-border bg-card p-4 text-left transition hover:border-brand/50"
              >
                <div className="text-sm font-semibold">{m.label}</div>
                <div className="mt-1 truncate text-[11px] text-muted-foreground">{m.path}</div>
              </button>
            ))}
          </div>
          {items.length === 0 && (
            <div className="py-16 text-center text-sm text-muted-foreground">No module matches “{q}”.</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ControlPanel;