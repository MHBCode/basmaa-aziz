'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import type { Story } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Textarea } from '../ui/textarea';
import { FileUploader } from './file-uploader';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import Image from 'next/image';

const pageSchema = z.object({
  type: z.enum(['text', 'image']),
  content: z.string().min(1, { message: 'المحتوى لا يمكن أن يكون فارغًا.' }),
});

const formSchema = z.object({
  title: z.string().min(2, { message: 'يجب أن يكون العنوان حرفين على الأقل.' }),
  coverImageURL: z.string().url({ message: 'الرجاء رفع صورة للغلاف.' }),
  pages: z.array(pageSchema).min(1, { message: 'يجب أن تحتوي القصة على صفحة واحدة على الأقل.' }),
});

type StoryFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Story | null;
};

export function StoryForm({ isOpen, onClose, onSubmit, initialData }: StoryFormProps) {
  const [isCoverImageValid, setIsCoverImageValid] = useState(!!initialData?.coverImageURL);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || { title: '', coverImageURL: '', pages: [{ type: 'text', content: '' }] },
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'pages',
  });

  useEffect(() => {
    form.reset(initialData || { title: '', coverImageURL: '', pages: [{ type: 'text', content: '' }] });
    setIsCoverImageValid(!!initialData?.coverImageURL);
  }, [initialData, form, isOpen]);

  const handleCoverImageUpload = (url: string) => {
    form.setValue('coverImageURL', url, { shouldValidate: true });
    setIsCoverImageValid(!!url);
  };
  
  const handlePageImageUpload = (url: string, index: number) => {
    update(index, { type: 'image', content: url });
    form.setValue(`pages.${index}.content`, url, { shouldValidate: true });
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{initialData ? 'تعديل قصة' : 'إضافة قصة جديدة'}</DialogTitle>
        </DialogHeader>
        <div className="flex-grow overflow-y-auto pr-6 pl-2 -mr-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عنوان القصة</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: الأسد الذي فقد زئيره" {...field} />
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
                        onUpload={handleCoverImageUpload} 
                        fileType="image" 
                        currentValue={field.value}
                        onValidationChange={setIsCoverImageValid}
                    />
                  </FormControl>
                  <FormMessage />
                  {field.value && (
                    <div className="relative mt-4 w-48 h-36 rounded-md overflow-hidden">
                        <Image src={field.value} alt="Cover Preview" fill className="object-cover" />
                    </div>
                  )}
                </FormItem>
              )}
            />

            <div>
              <FormLabel>صفحات القصة</FormLabel>
              <div className="space-y-4 mt-2">
                {fields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                     <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4">
                        <FormField
                            control={form.control}
                            name={`pages.${index}.type`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>نوع الصفحة</FormLabel>
                                <Select onValueChange={(value) => {
                                    field.onChange(value);
                                    form.setValue(`pages.${index}.content`, ''); // Reset content on type change
                                }} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="اختر نوعًا" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="text">نص</SelectItem>
                                    <SelectItem value="image">صورة</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`pages.${index}.content`}
                            render={({ field: contentField }) => (
                                <FormItem>
                                    <FormLabel>{form.watch(`pages.${index}.type`) === 'text' ? 'محتوى النص' : 'صورة الصفحة'}</FormLabel>
                                     {form.watch(`pages.${index}.type`) === 'text' ? (
                                        <FormControl>
                                            <Textarea placeholder="اكتب محتوى الصفحة هنا..." {...contentField} />
                                        </FormControl>
                                     ) : (
                                        <FormControl>
                                          <div>
                                            <FileUploader 
                                                onUpload={(url) => handlePageImageUpload(url, index)} 
                                                fileType="image"
                                                currentValue={contentField.value}
                                                onValidationChange={() => {}}
                                            />
                                            {contentField.value && (
                                                <div className="relative mt-4 h-32 w-48 object-cover rounded-md overflow-hidden">
                                                    <Image src={contentField.value} alt={`Page ${index+1} Preview`} fill className="object-cover" />
                                                </div>
                                            )}
                                          </div>
                                        </FormControl>
                                     )}
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <Button type="button" variant="destructive" size="sm" onClick={() => remove(index)} className="absolute top-2 left-2">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => append({ type: 'text', content: '' })}
                >
                  <PlusCircle className="ml-2 h-4 w-4" />
                  أضف صفحة جديدة
                </Button>
              </div>
               <FormMessage>{form.formState.errors.pages?.root?.message}</FormMessage>
            </div>
            
            <DialogFooter className="sticky bottom-0 bg-background pt-4 pb-0 -mx-6 px-6">
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={onClose}>
                        إلغاء
                    </Button>
                    <Button type="submit" disabled={!isCoverImageValid}>حفظ القصة</Button>
                </div>
            </DialogFooter>
          </form>
        </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
