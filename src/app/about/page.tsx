
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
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
        title="عن عبد العزيز"
        description="هنا ستجد معلومات عن عبد العزيز الجاسم. سيتم إضافة المحتوى قريباً."
      />
      <div className="mt-12 prose prose-lg dark:prose-invert max-w-4xl mx-auto text-center">
        <p>المحتوى سيأتي قريباً...</p>
      </div>
    </div>
  );
}
