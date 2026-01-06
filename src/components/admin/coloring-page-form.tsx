
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { ColoringPage } from '@/lib/types';
import { useEffect } from 'react';
import { FileUploader } from './file-uploader';

const formSchema = z.object({
  title: z.string().min(2, { message: 'يجب أن يكون العنوان حرفين على الأقل.' }),
  imageURL: z.string().url({ message: 'الرجاء إدخال رابط صالح للصورة.' }),
  pdfURL: z.string().url({ message: 'الرجاء إدخال رابط صالح لملف PDF.' }),
});

type ColoringPageFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: ColoringPage | null;
};

export function ColoringPageForm({ isOpen, onClose, onSubmit, initialData }: ColoringPageFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || { title: '', imageURL: '', pdfURL: '' },
  });

  useEffect(() => {
    form.reset(initialData || { title: '', imageURL: '', pdfURL: '' });
  }, [initialData, form, isOpen]);

  const handleImageUpload = (url: string) => {
    form.setValue('imageURL', url);
  };

  const handlePdfUpload = (url: string) => {
    form.setValue('pdfURL', url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{initialData ? 'تعديل صفحة تلوين' : 'إضافة صفحة تلوين جديدة'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عنوان الصفحة</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: أسد الغابة" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageURL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>صورة المعاينة (Image)</FormLabel>
                  <FormControl>
                    <>
                      <Input placeholder="https://example.com/image.png" {...field} dir="ltr" />
                      <FileUploader onUpload={handleImageUpload} fileType="image" />
                      {field.value && <img src={field.value} alt="Preview" className="mt-4 w-48 h-36 object-cover rounded-md" />}
                    </>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pdfURL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ملف الطباعة (PDF)</FormLabel>
                  <FormControl>
                    <>
                      <Input placeholder="https://example.com/file.pdf" {...field} dir="ltr" />
                      <FileUploader onUpload={handlePdfUpload} fileType="application/pdf" />
                    </>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                إلغاء
              </Button>
              <Button type="submit">حفظ الصفحة</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
