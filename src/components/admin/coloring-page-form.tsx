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
import Image from 'next/image';

const formSchema = z.object({
  title: z.string().min(2, { message: 'يجب أن يكون العنوان حرفين على الأقل.' }),
  imageURL: z.string().min(1, { message: 'الرجاء رفع صورة للمعاينة.' }),
  pdfURL: z.string().min(1, { message: 'الرجاء رفع ملف PDF.' }),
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
    form.setValue('imageURL', url, { shouldValidate: true });
  };

  const handlePdfUpload = (url: string) => {
    form.setValue('pdfURL', url, { shouldValidate: true });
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
                    <FileUploader 
                        onUpload={handleImageUpload} 
                        fileType="image"
                        currentValue={field.value}
                    />
                  </FormControl>
                  <FormMessage />
                  {field.value && (
                     <div className="relative mt-4 w-48 h-36 rounded-md overflow-hidden">
                        <Image src={field.value} alt="Preview" fill className="object-cover" />
                    </div>
                  )}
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
                    <FileUploader 
                        onUpload={handlePdfUpload} 
                        fileType="application/pdf"
                        currentValue={field.value}
                    />
                  </FormControl>
                  <FormMessage />
                   {field.value && (
                    <p className="text-sm text-muted-foreground mt-2">
                        <a href={field.value} target="_blank" rel="noopener noreferrer" className="underline">
                            ملف PDF الحالي
                        </a>
                    </p>
                  )}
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
