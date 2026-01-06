
'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { StoryForm } from './story-form';
import { WithId } from '@/firebase/firestore/use-collection';
import type { Story } from '@/lib/types';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Skeleton } from '../ui/skeleton';
import Image from 'next/image';

export function StoriesManager() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<WithId<Story> | null>(null);

  const firestore = useFirestore();
  const storiesCollection = useMemoFirebase(() => collection(firestore, 'stories'), [firestore]);
  const { data: stories, isLoading, error } = useCollection<Story>(storiesCollection);

  const handleAdd = () => {
    setEditingStory(null);
    setIsFormOpen(true);
  };

  const handleEdit = (story: WithId<Story>) => {
    setEditingStory(story);
    setIsFormOpen(true);
  };

  const handleDelete = async (storyId: string) => {
    const storyDoc = doc(firestore, 'stories', storyId);
    await deleteDoc(storyDoc);
  };

  const handleFormSubmit = async (data: Story) => {
    if (editingStory) {
      const storyDoc = doc(firestore, 'stories', editingStory.id);
      await updateDoc(storyDoc, { ...data });
    } else {
      await addDoc(storiesCollection, { ...data, createdAt: serverTimestamp() });
    }
    setIsFormOpen(false);
    setEditingStory(null);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>إدارة القصص</CardTitle>
          <Button onClick={handleAdd}>
            <PlusCircle className="ml-2 h-4 w-4" />
            أضف قصة
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}
        {error && <p className="text-destructive">حدث خطأ: {error.message}</p>}
        <div className="space-y-4">
          {stories?.map((story) => (
            <div key={story.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <Image src={story.coverImageURL} alt={story.title} width={60} height={45} className="rounded-md object-cover" />
                <h3 className="font-semibold">{story.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(story)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
                      <AlertDialogDescription>
                        سيؤدي هذا الإجراء إلى حذف القصة وجميع صفحاتها نهائيًا. لا يمكن التراجع عن هذا الإجراء.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(story.id)} className="bg-destructive hover:bg-destructive/90">
                        حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
          {!isLoading && stories?.length === 0 && <p>لم تتم إضافة أي قصص بعد.</p>}
        </div>

        <StoryForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={editingStory}
        />
      </CardContent>
    </Card>
  );
}
