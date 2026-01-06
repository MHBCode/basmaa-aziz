import { notFound } from 'next/navigation';
import StoryClientPage from './story-client-page';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { Story, ImagePlaceholder } from '@/lib/types';

type StoryPageProps = {
  params: {
    id: string;
  };
};

// This function is needed to get the Firestore instance.
const { firestore } = initializeFirebase();

async function getStory(id: string) {
    if (!firestore) return null;
    const storyRef = doc(firestore, 'stories', id);
    const storySnap = await getDoc(storyRef);
    if (!storySnap.exists()) {
        return null;
    }
    return { id: storySnap.id, ...storySnap.data() } as Story;
}

async function getImages() {
    if (!firestore) return [];
    const imagesRef = collection(firestore, 'images');
    const imagesSnap = await getDocs(imagesRef);
    return imagesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ImagePlaceholder[];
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
    if (!firestore) return [];
    const storiesRef = collection(firestore, 'stories');
    const storiesSnap = await getDocs(storiesRef);
    return storiesSnap.docs.map((doc) => ({
        id: doc.id,
    }));
}
