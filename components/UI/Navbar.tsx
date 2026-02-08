"use client";

import { Input } from "./Input";
import { useState, useEffect, useContext } from "react";
import { SearchContext } from "@/context/SearchContext";

export function Navbar() {
  const { search, setSearch } = useContext(SearchContext);

  return (
    <nav className="h-16 border-b border-gray-200 flex items-center px-6 bg-white sticky top-0 z-40">
      {/* Padding left 16 agar tidak kena tombol previous di layout */}
      <div className="max-w-md w-full pl-16">
        <Input 
          placeholder="Cari produk..." 
          className="bg-gray-50 border-gray-200 h-9 rounded-md text-sm" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </nav>
  );
}