
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';
import { getSdks } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

type StoryPageProps = {
  params: {
    id: string;
  };
};

// This function is now for server-side rendering
async function getStory(id: string): Promise<Story | null> {
  // We can't use hooks on the server, so we initialize a temporary client
  const { firestore } = getSdks();
  const storyRef = doc(firestore, 'stories', id);
  const storySnap = await getDoc(storyRef);

  if (!storySnap.exists()) {
    return null;
  }
  return { id: storySnap.id, ...storySnap.data() } as Story;
}


export default async function StoryPage({ params }: StoryPageProps) {
  const story = await getStory(params.id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}
