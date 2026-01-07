
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import type { Story } from "@/lib/types";

// Helper function to generate a URL-friendly slug from a title
function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
}

async function getStories(): Promise<Story[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/story.json`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error(`Failed to fetch stories: ${res.statusText}`);
    }
    const data = await res.json();
    return data.stories.map((story: Omit<Story, 'id'>) => ({
      ...story,
      id: slugify(story.title),
    }));
  } catch (error) {
    console.error("Error fetching stories:", error);
    return [];
  }
}

export default async function StoriesPage() {
  const stories = await getStories();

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
        {stories.map((story) => (
            <Card key={story.id} className="overflow-hidden group">
            <Link href={`/stories/${story.id}`} className="block">
                <CardHeader className="p-0 border-b">
                <div className="aspect-w-4 aspect-h-3">
                    {story.coverImage && (
                    <Image
                        src={`/${story.coverImage}`}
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
        ))}
      </div>
    </div>
  );
}
