
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';
import { promises as fs } from 'fs';
import path from 'path';

type StoryPageProps = {
  params: {
    id: string;
  };
};

async function getStory(id: string): Promise<Story | undefined> {
  try {
    const filePath = path.join(process.cwd(), 'public', 'story.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    // Find the story by its storyID
    const story = data.stories.find((story: Story) => story.storyID === id);
    if (story) {
        return { ...story, id };
    }
    return undefined;
  } catch (error) {
    console.error("Error reading story.json:", error);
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
