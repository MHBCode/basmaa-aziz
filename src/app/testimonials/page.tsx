
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home } from "lucide-react";
import Link from "next/link";

export default function TestimonialsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="flex justify-center mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="h-4 w-4 ml-2" />
              <span>الرئيسية</span>
            </Link>
          </Button>
      </div>
      <PageHeader 
        title="يقولون عن عبد العزيز"
        description="آراء وانطباعات من شخصيات ومؤسسات حول مبادرات عبد العزيز."
      />
      <div className="mt-12 text-center">
        <p className="text-muted-foreground">سيتم إضافة المحتوى قريبًا.</p>
      </div>
    </div>
  );
}
