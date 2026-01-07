
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import type { Story } from "@/lib/types";
import { promises as fs } from 'fs';
import path from 'path';

async function getStories(): Promise<Story[]> {
  try {
    // Correctly read the file from the filesystem
    const filePath = path.join(process.cwd(), 'public', 'story.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    
    // The rest of the logic remains the same
    return data.stories.map((story: any) => ({
      ...story,
      id: story.storyID,
    }));
  } catch (error) {
    console.error("Error reading story.json:", error);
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
            <Link href={`/stories/${story.storyID}`} className="block">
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
