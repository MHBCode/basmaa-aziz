'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useFirestore } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const pageSchema = z.object({
  type: z.enum(['text', 'image']),
  content: z.string().min(1, 'المحتوى مطلوب'),
});

const formSchema = z.object({
  title: z.string().min(1, 'العنوان مطلوب'),
  coverImageId: z.string().min(1, 'معرف صورة الغلاف مطلوب'),
  pages: z.array(pageSchema).min(1, 'يجب أن تحتوي القصة على صفحة واحدة على الأقل'),
});

type AddStoryFormValues = z.infer<typeof formSchema>;

export function AddStoryForm({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<AddStoryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      coverImageId: '',
      pages: [{ type: 'text', content: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'pages',
  });

  const onSubmit = async (values: AddStoryFormValues) => {
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'خطأ',
        description: 'Firestore غير متاح.',
      });
      return;
    }

    try {
      await addDoc(collection(firestore, 'stories'), values);
      toast({
        title: 'نجاح',
        description: 'تمت إضافة القصة بنجاح!',
      });
      form.reset();
      setOpen(false);
    } catch (error) {
      console.error('Error adding story: ', error);
      toast({
        variant: 'destructive',
        title: 'خطأ',
        description: 'حدث خطأ أثناء إضافة القصة.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>إضافة قصة جديدة</DialogTitle>
          <DialogDescription>
            املأ التفاصيل أدناه لإنشاء قصة جديدة.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عنوان القصة</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: الوحش الذي فقد زئيره" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="coverImageId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>معرف صورة الغلاف</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: cover_story_1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <FormLabel>صفحات القصة</FormLabel>
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-start gap-4 border p-4 rounded-md">
                  <div className="grid gap-2 flex-1">
                     <FormField
                      control={form.control}
                      name={`pages.${index}.type`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>نوع الصفحة</FormLabel>
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="اختر نوع الصفحة" />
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
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>المحتوى</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={form.getValues(`pages.${index}.type`) === 'text' ? "اكتب محتوى الصفحة هنا..." : "أدخل معرف الصورة هنا..."}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => remove(index)}
                    className='mt-8'
                  >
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
                إضافة صفحة
              </Button>
            </div>


            <DialogFooter>
              <Button type="submit">حفظ القصة</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
