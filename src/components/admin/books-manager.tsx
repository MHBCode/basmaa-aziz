
'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { BookForm } from './book-form';
import { WithId } from '@/firebase/firestore/use-collection';
import type { Book } from '@/lib/types';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Skeleton } from '../ui/skeleton';
import Image from 'next/image';

export function BooksManager() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<WithId<Book> | null>(null);

  const firestore = useFirestore();
  const booksCollection = useMemoFirebase(() => collection(firestore, 'book_references'), [firestore]);
  const { data: books, isLoading, error } = useCollection<Book>(booksCollection);

  const handleAdd = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleEdit = (book: WithId<Book>) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleDelete = async (bookId: string) => {
    const bookDoc = doc(firestore, 'book_references', bookId);
    await deleteDoc(bookDoc);
  };

  const handleFormSubmit = async (data: Book) => {
    if (editingBook) {
      const bookDoc = doc(firestore, 'book_references', editingBook.id);
      await updateDoc(bookDoc, { ...data });
    } else {
      await addDoc(booksCollection, { ...data, createdAt: serverTimestamp() });
    }
    setIsFormOpen(false);
    setEditingBook(null);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>إدارة الكتب</CardTitle>
          <Button onClick={handleAdd}>
            <PlusCircle className="ml-2 h-4 w-4" />
            أضف كتاب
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
          {books?.map((book) => (
            <div key={book.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <Image src={book.coverImageURL} alt={book.title} width={40} height={60} className="rounded-md object-cover" />
                <div>
                  <h3 className="font-semibold">{book.title}</h3>
                  <p className="text-sm text-muted-foreground">{book.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(book)}>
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
                        سيؤدي هذا الإجراء إلى حذف الكتاب نهائيًا. لا يمكن التراجع عن هذا الإجراء.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(book.id)} className="bg-destructive hover:bg-destructive/90">
                        حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
          {!isLoading && books?.length === 0 && <p>لم تتم إضافة أي كتب بعد.</p>}
        </div>

        <BookForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={editingBook}
        />
      </CardContent>
    </Card>
  );
}
