
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Download, Home, Image as ImageIcon } from "lucide-react";
import type { ColoringPage as ColoringPageType } from "@/lib/types";
import { coloringPages } from "@/lib/data";


export default function ColoringPage() {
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
        title="صفحات للتلوين"
        description="أطلق العنان لإبداعك! حمّل صفحات التلوين هذه واجعلها تنبض بالحياة بألوانك الخاصة."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {coloringPages.map((page) => {
        return (
            <Card key={page.id} className="flex flex-col group overflow-hidden">
            <CardHeader className="p-0 border-b">
                <div className="aspect-w-4 aspect-h-3">
                {page.imageURL && (
                    <Image
                    src={page.imageURL}
                    alt={page.title}
                    width={600}
                    height={450}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                )}
                </div>
            </CardHeader>
            <CardContent className="p-6 flex-grow">
                <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{page.title}</CardTitle>
            </CardContent>
            <CardFooter className="p-6 pt-0 grid grid-cols-2 gap-4">
                <Button asChild>
                <a href={page.pdfURL} download target="_blank">
                    <Download className="ml-2 h-4 w-4" />
                    PDF تحميل
                </a>
                </Button>
                <Button asChild variant="secondary">
                <a href={page.imageURL} download target="_blank">
                    <ImageIcon className="ml-2 h-4 w-4" />
                    صورة
                </a>
                </Button>
            </CardFooter>
            </Card>
        );
        })}
      </div>
    </div>
  );
}
