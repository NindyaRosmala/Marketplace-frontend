"use client";
import { createContext, useState, ReactNode, Dispatch, SetStateAction } from "react";

interface SearchContextType {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}

export const SearchContext = createContext<SearchContextType>({
  search: "",
  setSearch: () => {}, // ini hanya default, tidak masalah
});

export function SearchProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState<string>("");

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
}
