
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
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/story.json`, { cache: 'no-store' });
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

export default async function StoryPage({ params: { id } }: StoryPageProps) {
  const story = await getStory(id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}
