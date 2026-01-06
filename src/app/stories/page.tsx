
'use client';

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import type { Story, ImagePlaceholder } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { stories as allStories } from '@/lib/data';
import { images as allImages } from '@/lib/placeholder-images';
import { useEffect, useState } from "react";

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
    const [isLoading, setIsLoading] = useState(true);
    const [stories, setStories] = useState<Story[]>([]);
    const [images, setImages] = useState<ImagePlaceholder[]>([]);

    useEffect(() => {
        setStories(allStories);
        setImages(allImages);
        setIsLoading(false);
    }, []);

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
        {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <StoryCardSkeleton key={i} />)
        ) : (
            stories.map((story) => {
                const storyImage = images.find(p => p.id === story.coverImageId);
                return (
                    <Card key={story.id} className="overflow-hidden group">
                    <Link href={`/stories/${story.id}`} className="block">
                        <CardHeader className="p-0 border-b">
                        <div className="aspect-w-4 aspect-h-3">
                            {storyImage && (
                            <Image
                                src={storyImage.imageUrl}
                                alt={story.title}
                                width={600}
                                height={450}
                                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={storyImage.imageHint}
                            />
                            )}
                        </div>
                        </CardHeader>
                        <CardContent className="p-6">
                        <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">{story.title}</CardTitle>
                        </CardContent>
                    </Link>
                    </Card>
                );
            })
        )}
      </div>
    </div>
  );
}
