
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';

type StoryPageProps = {
  params: {
    id: string;
  };
};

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


async function getStory(id: string): Promise<Story | undefined> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/story.json`, { cache: 'no-store' });
     if (!res.ok) {
        throw new Error(`Failed to fetch stories: ${res.statusText}`);
    }
    const data = await res.json();
    const story = data.stories.find((story: Omit<Story, 'id'>) => slugify(story.title) === id);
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
