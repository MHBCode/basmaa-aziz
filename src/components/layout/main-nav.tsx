import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { BookOpen, Brush, Home, Feather } from "lucide-react";

const navItems = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/stories', label: 'القصص', icon: Feather },
    { href: '/books', label: 'كتب', icon: BookOpen },
    { href: '/coloring', label: 'تلوين', icon: Brush },
];

export function MainNav() {
  const pathname = usePathname();
  
  return (
    <nav className="hidden md:flex items-center gap-6 text-base font-medium">
       {navItems.map((item) => (
         <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 transition-colors hover:text-primary",
              pathname === item.href ? "text-primary font-semibold" : "text-foreground/80"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
       ))}
    </nav>
  );
}
