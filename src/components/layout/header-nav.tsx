'use client';

import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "./mobile-nav";

export function HeaderNav() {
  return (
    <div className="flex items-center">
      <MainNav />
      <MobileNav />
    </div>
  );
}
