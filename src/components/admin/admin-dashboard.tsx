
'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StoriesManager } from './stories-manager';
import { BooksManager } from './books-manager';
import { ColoringPagesManager } from './coloring-pages-manager';
import { PageHeader } from '../page-header';

export function AdminDashboard() {
  return (
    <div className="container py-12 md:py-16">
      <PageHeader title="لوحة التحكم" description="إدارة محتوى الموقع من هنا." />

      <Tabs defaultValue="stories" className="mt-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="stories">القصص</TabsTrigger>
          <TabsTrigger value="books">الكتب</TabsTrigger>
          <TabsTrigger value="coloring">صفحات التلوين</TabsTrigger>
        </TabsList>
        <TabsContent value="stories">
          <StoriesManager />
        </TabsContent>
        <TabsContent value="books">
          <BooksManager />
        </TabsContent>
        <TabsContent value="coloring">
          <ColoringPagesManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
