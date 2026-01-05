import { BookHeart } from "lucide-react";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t border-white/10">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookHeart className="h-5 w-5 text-primary" />
            <span>
                © {currentYear} عبد العزيز الجاسم. جميع الحقوق محفوظة.
            </span>
        </div>
        <div className="text-sm text-muted-foreground">
            صنع بحب في قطر
        </div>
      </div>
    </footer>
  );
}
