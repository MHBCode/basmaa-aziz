
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';

type StoryPageProps = {
  params: {
    id: string;
  };
};

async function getStory(id: string): Promise<Story | undefined> {
  try {
    const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
    const host = process.env.VERCEL_URL || 'localhost:9002';
    const res = await fetch(`${protocol}://${host}/story.json`, { cache: 'no-store' });
     if (!res.ok) {
        throw new Error(`Failed to fetch stories: ${res.statusText}`);
    }
    const data = await res.json();
    // Find the story by its storyID
    const story = data.stories.find((story: Story) => story.storyID === id);
    if (story) {
        return { ...story, id };
    }
    return undefined;
  } catch (error) {
    console.error("Error fetching story:", error);
    return undefined;
  }
}

export default async function StoryPage({ params }: StoryPageProps) {
  const story = await getStory(params.id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}
