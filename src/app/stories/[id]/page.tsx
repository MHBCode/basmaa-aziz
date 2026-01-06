
import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import type { Story } from '@/lib/types';
import { getSdks } from '@/firebase';
import { doc, getDoc, getDocs, collection, orderBy, query } from 'firebase/firestore';

type StoryPageProps = {
  params: {
    id: string;
  };
};

async function getStory(id: string): Promise<Story | null> {
  const { firestore } = getSdks(null as any); // Can't use hooks server-side
  const storyRef = doc(firestore, 'stories', id);
  const storySnap = await getDoc(storyRef);

  if (!storySnap.exists()) {
    return null;
  }

  const storyData = storySnap.data() as Omit<Story, 'id' | 'pages'>;
  
  // Since pages are now a subcollection, we need to fetch them separately.
  // This logic assumes you are not storing pages as a subcollection, but as a field in the story document.
  // If you change to subcollections, this needs to be updated.
  const pages = (storySnap.data()?.pages || []) as { type: 'text' | 'image'; content: string }[];

  return { 
    id: storySnap.id, 
    ...storyData,
    pages 
  };
}


export default async function StoryPage({ params }: StoryPageProps) {
  const story = await getStory(params.id);

  if (!story) {
    notFound();
  }

  return <StoryClientPage story={story} />;
}
