"use client";

import Link from "next/link";
import { Button } from "./Button";

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-sidebar text-sidebar-foreground p-6 flex flex-col">
      <h2 className="text-xl font-bold mb-8 text-sidebar-primary">Group5 Store</h2>

      <nav className="flex-1 space-y-2">
        <Link href="/katalog">
          <Button variant="ghost" className="w-full justify-start">Katalog</Button>
        </Link>
        <Link href="/checkout">
          <Button variant="ghost" className="w-full justify-start">Checkout</Button>
        </Link>
        <Link href="/contact">
          <Button variant="ghost" className="w-full justify-start">Contact Center</Button>
        </Link>
      </nav>

      <Button
        variant="outline"
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </Button>
    </aside>
  );
}
