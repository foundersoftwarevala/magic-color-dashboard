import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LayoutGrid, Menu, Search, X } from "lucide-react";
import logoAsset from "@/assets/softwarevala-logo-official.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ROLE_CATEGORIES, type RoleId } from "@/components/super-admin-wireframe/ControlPanelSidebar";

type ModuleRoleSidebarProps = {
  activeRole: RoleId;
};

export function ModuleRoleSidebar({ activeRole }: ModuleRoleSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const roles = ROLE_CATEGORIES.filter((role) =>
    role.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const renderNavigation = (closeMenu: () => void, mobile: boolean) => (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-border px-4">
        <Link
          to="/control-panel"
          onClick={closeMenu}
          className="flex min-w-0 flex-1 items-center gap-3"
          aria-label="Back to Control Panel"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-sidebar-accent text-sidebar-primary">
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-sidebar-foreground">Control Panel</span>
            <span className="block text-xs text-muted-foreground">All dashboards</span>
          </span>
        </Link>
        {mobile && (
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Close dashboard menu"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="shrink-0 px-3 py-3">
        <label htmlFor={mobile ? "mobile-dashboard-search" : "desktop-dashboard-search"} className="sr-only">
          Search dashboards
        </label>
        <div className="flex h-10 items-center gap-2 rounded-md border border-sidebar-border bg-background px-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id={mobile ? "mobile-dashboard-search" : "desktop-dashboard-search"}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search dashboards"
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="shrink-0 px-4 pb-2 text-[11px] font-semibold uppercase text-muted-foreground">
        {roles.length} dashboards
      </div>

      <nav aria-label="Dashboard navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2 pb-3">
        {roles.map((role) => {
          const Icon = role.icon;
          const active = role.id === activeRole;
          return (
            <Link
              key={role.id}
              to="/m/$module"
              params={{ module: role.id }}
              preload="intent"
              onClick={closeMenu}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 truncate">{role.label}</span>
            </Link>
          );
        })}
        {roles.length === 0 && (
          <p className="px-3 py-4 text-sm text-muted-foreground">No dashboards match that search.</p>
        )}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        data-testid="module-dashboard-sidebar"
        className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex lg:flex-col"
      >
        {renderNavigation(() => {}, false)}
      </aside>

      <Button
        variant="outline"
        size="icon"
        onClick={() => setMobileOpen(true)}
        aria-label="Open dashboard menu"
        aria-expanded={mobileOpen}
        className="fixed right-4 top-4 z-50 h-10 w-10 border border-border bg-background/90 shadow-lg lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </Button>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard navigation">
          <Button
            variant="ghost"
            className="absolute inset-0 h-full w-full rounded-none bg-background/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-label="Close dashboard menu"
          />
          <aside
            id="mobile-dashboard-navigation"
            data-testid="module-dashboard-sidebar"
            className="absolute inset-y-0 left-0 z-10 flex w-[288px] max-w-[88vw] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl"
          >
            {renderNavigation(() => setMobileOpen(false), true)}
          </aside>
        </div>
      )}
    </>
  );
}