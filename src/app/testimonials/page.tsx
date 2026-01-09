
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home, Loader2, Send, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, query, where, getDocs, serverTimestamp, orderBy } from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import type { Comment as Testimonial } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      console.log('--- Step 1: Starting to fetch testimonials ---');
      setIsLoading(true);
      setError(null);
      try {
        const testimonialsCol = collection(firestore, 'testimonials');
        console.log('--- Step 2: Created collection reference ---', testimonialsCol);
        
        const q = query(testimonialsCol, where('status', '==', 'approved'), orderBy('createdAt', 'desc'));
        console.log('--- Step 3: Created query ---', q);

        console.log('--- Step 4: Attempting to get documents from Firestore... ---');
        const testimonialSnapshot = await getDocs(q);
        console.log('--- Step 5: Successfully received response from Firestore ---');
        
        console.log(`--- Step 6: Found ${testimonialSnapshot.docs.length} documents. ---`);
        if (testimonialSnapshot.empty) {
          console.log('--- Firestore query returned no approved testimonials. ---');
        }

        const testimonialList = testimonialSnapshot.docs.map(doc => {
          console.log('--- Processing doc:', doc.id, doc.data());
          return { id: doc.id, ...doc.data() } as Testimonial;
        });

        setTestimonials(testimonialList);
        console.log('--- Step 7: Successfully set testimonials in state. ---');

      } catch (err: any) {
        console.error("---!!!!!!!!!! FIRESTORE FETCH ERROR !!!!!!!!!! ---");
        console.error("ERROR CODE:", err.code);
        console.error("ERROR MESSAGE:", err.message);
        console.error("FULL ERROR OBJECT:", err);
        console.error("---!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! ---");
        setError("لم نتمكن من جلب الرسائل. قد تكون هناك مشكلة في الاتصال بالخادم.");
        setTestimonials([]);
      } finally {
        setIsLoading(false);
        console.log('--- Step 8: Finished fetch attempt. ---');
      }
    };

    fetchTestimonials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: "الرجاء تعبئة جميع الحقول.",
      });
      return;
    }
    setIsSubmitting(true);
    console.log('--- SUBMIT: Attempting to add new testimonial. ---');

    try {
      const docRef = await addDoc(collection(firestore, 'testimonials'), {
        name,
        message,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      console.log('--- SUBMIT: Successfully added document with ID:', docRef.id);

      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لك على رسالتك. ستظهر بعد المراجعة.",
      });
      
      setName('');
      setMessage('');
      formRef.current?.reset();

    } catch (err: any) {
      console.error("---!!!!!!!!!! FIRESTORE SUBMIT ERROR !!!!!!!!!! ---");
      console.error("ERROR CODE:", err.code);
      console.error("ERROR MESSAGE:", err.message);
      console.error("FULL ERROR OBJECT:", err);
      console.error("---!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! ---");
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: "حدث خطأ غير متوقع أثناء إرسال رسالتك. الرجاء المحاولة مرة أخرى.",
      });
    } finally {
      setIsSubmitting(false);
      console.log('--- SUBMIT: Finished submission attempt. ---');
    }
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="flex justify-center mb-8">
        <Button asChild variant="outline">
          <Link href="/">
            <Home className="h-4 w-4 ml-2" />
            <span>الرئيسية</span>
          </Link>
        </Button>
      </div>

       {error && (
        <Alert variant="destructive" className="max-w-4xl mx-auto mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>خطأ في تحميل الرسائل</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <PageHeader
        title="رسائل الأصدقاء"
        description="اقرأ الرسائل التي تركها الأصدقاء والزوار، واترك بصمتك الخاصة."
      />

      <div className="max-w-4xl mx-auto mt-12">
        {isLoading ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : testimonials.length > 0 ? (
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-card/80">
                <CardContent className="p-6">
                  <p className="font-bold text-lg text-primary">{testimonial.name}</p>
                  <p className="mt-2 text-foreground/80 whitespace-pre-wrap">{testimonial.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          !error && <p className="text-center text-muted-foreground">لا توجد رسائل بعد. كن أول من يكتب رسالة!</p>
        )}
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-6 font-headline text-primary">أضف رسالتك</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-right text-muted-foreground">الاسم</label>
                <Input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  placeholder="اسمك الكريم"
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-right text-muted-foreground">الرسالة</label>
                <Textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={2000}
                  required
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                  className="bg-background"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full text-lg" size="lg">
                {isSubmitting ? <Loader2 className="ml-2 h-5 w-5 animate-spin" /> : <Send className="ml-2 h-5 w-5" />}
                <span>{isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
