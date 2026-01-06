
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story, ImagePlaceholder } from '@/lib/types';
import { stories as allStories } from '@/lib/data';
import { images as allImages } from '@/lib/placeholder-images';

type StoryPageProps = {
  params: {
    id: string;
  };
};

async function getStory(id: string): Promise<Story | null> {
    const story = allStories.find((s) => s.id === id);
    return story || null;
}

async function getImages(): Promise<ImagePlaceholder[]> {
    return allImages;
}

export default async function StoryPage({ params }: StoryPageProps) {
  const story = await getStory(params.id);
  const images = await getImages();

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} images={images} />;
}

// Generate static paths for each story
export async function generateStaticParams() {
    return allStories.map((story) => ({
        id: story.id,
    }));
}
