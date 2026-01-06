
'use client';

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { ExternalLink, Home } from "lucide-react";
import type { Book } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from 'firebase/firestore';


function BookCardSkeleton() {
    return (
        <Card className="flex flex-col group bg-card">
            <CardContent className="p-6 flex-grow flex flex-col items-center text-center gap-4">
                <Skeleton className="relative w-48 h-72 shadow-lg rounded-lg" />
                <Skeleton className="h-8 w-3/4 mt-4" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-1/2 mt-1" />
            </CardContent>
            <div className="p-6 pt-0">
                <Skeleton className="h-10 w-full" />
            </div>
        </Card>
    );
}

export default function BooksPage() {
  const firestore = useFirestore();
  const booksCollection = useMemoFirebase(() => query(collection(firestore, 'book_references'), orderBy('createdAt', 'desc')), [firestore]);
  const { data: books, isLoading, error } = useCollection<Book>(booksCollection);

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
        title="مكتبة المؤلف"
        description="تصفح مجموعة الكتب المنشورة لعبد العزيز الجاسم. كل كتاب يأخذك في رحلة فريدة."
      />
      {error && <p className="mt-8 text-center text-destructive">حدث خطأ أثناء تحميل الكتب: {error.message}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <BookCardSkeleton key={i} />)
        ) : (
            books?.map((book) => {
            return (
                <Card key={book.id} className="flex flex-col group bg-card">
                <a href={book.purchaseURL} target="_blank" rel="noopener noreferrer" className="flex flex-col h-full">
                    <CardContent className="p-6 flex-grow flex flex-col items-center text-center gap-4">
                    {book.coverImageURL && (
                        <div className="relative w-48 h-72 shadow-lg rounded-lg overflow-hidden transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                        <Image
                            src={book.coverImageURL}
                            alt={book.title}
                            fill
                            className="object-cover"
                            sizes="192px"
                        />
                        </div>
                    )}
                    <CardTitle className="font-headline text-2xl mt-4 group-hover:text-primary transition-colors">{book.title}</CardTitle>
                    <p className="text-muted-foreground text-sm flex-grow mt-2">{book.description}</p>
                    </CardContent>
                    <div className="p-6 pt-0">
                    <Button className="w-full">
                        <ExternalLink className="ml-2 h-4 w-4" />
                        اعرف المزيد
                    </Button>
                    </div>
                </a>
                </Card>
            );
            })
        )}
         {!isLoading && books?.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground mt-8">لم يتم العثور على كتب. قم بإضافة بعض الكتب من لوحة التحكم.</p>
        )}
      </div>
    </div>
  );
}
