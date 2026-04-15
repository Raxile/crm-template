import { createContext, useContext, useState, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SidebarContextValue {
  collapsed: boolean;
  expandedIds: Set<string>;
  activeId: string;
  toggleCollapsed: () => void;
  toggleExpanded: (id: string) => void;
  setActiveId: (id: string) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

export const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  expandedIds: new Set(),
  activeId: "dashboard",
  toggleCollapsed: () => {},
  toggleExpanded: () => {},
  setActiveId: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useSidebarState(): SidebarContextValue {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(["analytics"]));
  const [activeId, setActiveId] = useState("dashboard");

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      // Collapse all expanded items when sidebar is collapsed
      if (!prev) setExpandedIds(new Set());
      return !prev;
    });
  }, []);

  const toggleExpanded = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSetActiveId = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  return {
    collapsed,
    expandedIds,
    activeId,
    toggleCollapsed,
    toggleExpanded,
    setActiveId: handleSetActiveId,
  };
}
