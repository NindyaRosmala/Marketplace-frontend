"use client";
import { createContext, useState, ReactNode } from "react";

export const SearchContext = createContext({
  search: "",
  setSearch: (v: string) => {},
});

export function SearchProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState("");
  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
}
