
'use client';

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import type { Story } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from 'firebase/firestore';

function StoryCardSkeleton() {
    return (
        <Card className="overflow-hidden">
            <CardHeader className="p-0 border-b">
                <div className="aspect-w-4 aspect-h-3">
                    <Skeleton className="w-full h-full" />
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <Skeleton className="h-8 w-3/4" />
            </CardContent>
        </Card>
    );
}

export default function StoriesPage() {
    const firestore = useFirestore();
    const storiesCollection = useMemoFirebase(() => query(collection(firestore, 'stories'), orderBy('createdAt', 'desc')), [firestore]);
    const { data: stories, isLoading, error } = useCollection<Story>(storiesCollection);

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
        title="استكشف القصص"
        description="انطلق في رحلات خيالية مع مجموعة قصصنا. كل قصة هي مغامرة جديدة تنتظر من يكتشفها."
      />
       {error && <p className="mt-8 text-center text-destructive">حدث خطأ أثناء تحميل القصص: {error.message}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
        {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <StoryCardSkeleton key={i} />)
        ) : (
            stories?.map((story) => (
                <Card key={story.id} className="overflow-hidden group">
                <Link href={`/stories/${story.id}`} className="block">
                    <CardHeader className="p-0 border-b">
                    <div className="aspect-w-4 aspect-h-3">
                        {story.coverImageURL && (
                        <Image
                            src={story.coverImageURL}
                            alt={story.title}
                            width={600}
                            height={450}
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                        />
                        )}
                    </div>
                    </CardHeader>
                    <CardContent className="p-6">
                    <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">{story.title}</CardTitle>
                    </CardContent>
                </Link>
                </Card>
            ))
        )}
         {!isLoading && stories?.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground mt-8">لم يتم العثور على قصص. قم بإضافة بعض القصص من لوحة التحكم.</p>
        )}
      </div>
    </div>
  );
}
