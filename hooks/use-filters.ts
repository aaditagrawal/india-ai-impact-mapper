"use client";

import { useState, useCallback, useEffect } from "react";
import type { AppView, FilterState } from "@/lib/types";
import { DEFAULT_FILTERS } from "@/lib/filters";
import { parseFiltersFromURL, filtersToSearchString } from "@/lib/filter-url";

export function useFilters() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [view, setView] = useState<AppView>("sessions");
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    function restoreLocation() {
      const { search } = window.location;
      setFilters(parseFiltersFromURL(search));
      setView(new URLSearchParams(search).get("view") === "exhibitors" ? "exhibitors" : "sessions");
    }
    restoreLocation();
    setInitialized(true);
    window.addEventListener("popstate", restoreLocation);
    return () => window.removeEventListener("popstate", restoreLocation);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    const url = new URL(window.location.href);
    url.search = filtersToSearchString(filters, url.search);
    if (view === "exhibitors") url.searchParams.set("view", view);
    else url.searchParams.delete("view");
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }, [filters, view, initialized]);

  const updateFilters = useCallback((updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
  }, []);

  return { filters, updateFilters, clearFilters, view, setView };
}
