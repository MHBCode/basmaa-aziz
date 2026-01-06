
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';
import { stories } from '@/lib/data';

type StoryPageProps = {
  params: {
    id: string;
  };
};

async function getStory(id: string): Promise<Story | undefined> {
  return stories.find((story) => story.id === id);
}


export default async function StoryPage({ params }: StoryPageProps) {
  const story = await getStory(params.id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}
