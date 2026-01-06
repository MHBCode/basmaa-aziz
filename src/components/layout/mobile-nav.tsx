
'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Home, Feather, BookOpen, Brush } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/stories', label: 'القصص', icon: Feather },
    { href: '/books', label: 'كتب', icon: BookOpen },
    { href: '/coloring', label: 'تلوين', icon: Brush },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">فتح القائمة</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full max-w-sm p-0">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <Link href="/" className="flex items-center space-x-2 space-x-reverse" onClick={() => setOpen(false)}>
                <Image src="/logoAzeez.jpeg" alt="Balsam Aziz Logo" width={40} height={40} className="rounded-md" />
                 <span className="font-bold font-headline text-primary text-lg">بصمة عزيز</span>
              </Link>
            </div>
            <nav className="flex flex-col gap-2 p-4 mt-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-4 rounded-md p-3 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                    pathname === item.href ? "bg-accent text-accent-foreground" : "text-foreground/80"
                  )}
                >
                  <item.icon className="w-6 h-6" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
