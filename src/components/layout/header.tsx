"use client";

import Image from "next/image";
import Link from "next/link";
import { HeaderNav } from "./header-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-sm border-b">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logoAzeez.jpeg"
            alt="Balsam Aziz Logo"
            width={50}
            height={50}
            className="rounded-md"
            priority
          />
           <span className="font-bold font-headline text-primary text-xl">بصمة عزيز</span>
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
