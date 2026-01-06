'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Book } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Textarea } from '../ui/textarea';
import { FileUploader } from './file-uploader';
import Image from 'next/image';

const formSchema = z.object({
  title: z.string().min(2, { message: 'يجب أن يكون العنوان حرفين على الأقل.' }),
  description: z.string().min(10, { message: 'يجب أن يكون الوصف 10 أحرف على الأقل.' }),
  coverImageURL: z.string().url({ message: 'الرجاء رفع صورة للغلاف.' }),
  purchaseURL: z.string().url({ message: 'الرجاء إدخال رابط صالح للشراء.' }),
});

type BookFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Book | null;
};

export function BookForm({ isOpen, onClose, onSubmit, initialData }: BookFormProps) {
  const [isCoverImageValid, setIsCoverImageValid] = useState(!!initialData?.coverImageURL);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || { title: '', description: '', coverImageURL: '', purchaseURL: '' },
  });

  useEffect(() => {
    form.reset(initialData || { title: '', description: '', coverImageURL: '', purchaseURL: '' });
    setIsCoverImageValid(!!initialData?.coverImageURL);
  }, [initialData, form, isOpen]);
  
  const handleImageUpload = (url: string) => {
    form.setValue('coverImageURL', url, { shouldValidate: true });
    setIsCoverImageValid(!!url);
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{initialData ? 'تعديل كتاب' : 'إضافة كتاب جديد'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عنوان الكتاب</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: بصمة عزيز" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>وصف الكتاب</FormLabel>
                  <FormControl>
                    <Textarea placeholder="اكتب وصفًا موجزًا للكتاب..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="purchaseURL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رابط الشراء</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/buy" {...field} dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="coverImageURL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>صورة الغلاف</FormLabel>
                   <FormControl>
                    <FileUploader 
                        onUpload={handleImageUpload} 
                        fileType="image"
                        currentValue={field.value}
                        onValidationChange={setIsCoverImageValid}
                     />
                  </FormControl>
                  <FormMessage />
                  {field.value && (
                    <div className="relative mt-4 w-32 h-48 rounded-md overflow-hidden">
                        <Image src={field.value} alt="Preview" fill className="object-cover" />
                    </div>
                  )}
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                إلغاء
              </Button>
              <Button type="submit" disabled={!isCoverImageValid}>حفظ الكتاب</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
