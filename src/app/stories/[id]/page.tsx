
import { notFound } from 'next/navigation';
import { stories } from '@/lib/data';
import StoryClientPage from './story-client-page';

type StoryPageProps = {
  params: {
    id: string;
  };
};

export default function StoryPage({ params }: StoryPageProps) {
  const story = stories.find((s) => s.id === params.id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}

// Generate static paths for each story
export async function generateStaticParams() {
  return stories.map((story) => ({
    id: story.id,
  }));
}
