
'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { ColoringPageForm } from './coloring-page-form';
import { WithId } from '@/firebase/firestore/use-collection';
import type { ColoringPage } from '@/lib/types';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Skeleton } from '../ui/skeleton';
import Image from 'next/image';

export function ColoringPagesManager() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<WithId<ColoringPage> | null>(null);

  const firestore = useFirestore();
  const pagesCollection = useMemoFirebase(() => collection(firestore, 'coloring_pages'), [firestore]);
  const { data: pages, isLoading, error } = useCollection<ColoringPage>(pagesCollection);

  const handleAdd = () => {
    setEditingPage(null);
    setIsFormOpen(true);
  };

  const handleEdit = (page: WithId<ColoringPage>) => {
    setEditingPage(page);
    setIsFormOpen(true);
  };

  const handleDelete = async (pageId: string) => {
    const pageDoc = doc(firestore, 'coloring_pages', pageId);
    await deleteDoc(pageDoc);
  };

  const handleFormSubmit = async (data: ColoringPage) => {
    if (editingPage) {
      const pageDoc = doc(firestore, 'coloring_pages', editingPage.id);
      await updateDoc(pageDoc, { ...data });
    } else {
      await addDoc(pagesCollection, { ...data, createdAt: serverTimestamp() });
    }
    setIsFormOpen(false);
    setEditingPage(null);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>إدارة صفحات التلوين</CardTitle>
          <Button onClick={handleAdd}>
            <PlusCircle className="ml-2 h-4 w-4" />
            أضف صفحة تلوين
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
          {pages?.map((page) => (
            <div key={page.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <Image src={page.imageURL} alt={page.title} width={60} height={45} className="rounded-md object-cover" />
                <h3 className="font-semibold">{page.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(page)}>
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
                        سيؤدي هذا الإجراء إلى حذف صفحة التلوين نهائيًا. لا يمكن التراجع عن هذا الإجراء.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(page.id)} className="bg-destructive hover:bg-destructive/90">
                        حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
          {!isLoading && pages?.length === 0 && <p>لم تتم إضافة صفحات تلوين بعد.</p>}
        </div>

        <ColoringPageForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={editingPage}
        />
      </CardContent>
    </Card>
  );
}
