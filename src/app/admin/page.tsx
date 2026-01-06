'use client';

import { useState, useEffect } from 'react';
import { useCollection } from '@/firebase';
import type { Story, Book, ColoringPage } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { AddStoryForm } from '@/components/admin/add-story-form';
import { PlusCircle } from 'lucide-react';

const ADMIN_PASSWORD = 'aziz'; // A simple password for now

function AdminDashboard() {
  const { data: stories, loading: storiesLoading } = useCollection<Story>('stories');
  const { data: books, loading: booksLoading } = useCollection<Book>('books');
  const { data: coloringPages, loading: coloringPagesLoading } = useCollection<ColoringPage>('coloringPages');
  
  const isLoading = storiesLoading || booksLoading || coloringPagesLoading;

  return (
    <div className="container py-12 md:py-16">
      <div className="flex items-center justify-between">
        <PageHeader title="لوحة التحكم" description="إدارة محتوى الموقع من هنا." />
      </div>


      {isLoading ? (
        <p className="text-center mt-12">Loading content...</p>
      ) : (
        <div className="mt-12 grid gap-8">
          <section>
            <div className='flex items-center justify-between mb-4'>
              <h3 className="text-2xl font-bold font-headline">القصص ({stories.length})</h3>
              <AddStoryForm>
                <Button>
                  <PlusCircle className="ml-2 h-4 w-4" />
                  أضف قصة
                </Button>
              </AddStoryForm>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stories.map(story => (
                <Card key={story.id}>
                  <CardHeader>
                    <CardTitle>{story.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold font-headline mb-4">الكتب ({books.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {books.map(book => (
                <Card key={book.id}>
                  <CardHeader>
                    <CardTitle>{book.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold font-headline mb-4">صفحات التلوين ({coloringPages.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coloringPages.map(page => (
                <Card key={page.id}>
                  <CardHeader>
                    <CardTitle>{page.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}


export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };
  
  if (!isClient) {
    return null;
  }

  if (isAuthenticated) {
    return <AdminDashboard />;
  }

  return (
    <div className="container flex flex-col items-center justify-center min-h-[60vh] text-center py-12">
      <div className="w-full max-w-sm">
        <PageHeader title="صفحة الإدارة" description="الرجاء إدخال كلمة المرور للوصول." />
        <div className="mt-8 flex flex-col gap-4">
          <Input 
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="text-center"
          />
          <Button onClick={handleLogin}>دخول</Button>
          {error && <p className="text-sm font-medium text-destructive">{error}</p>}
        </div>
      </div>
    </div>
  );
}
