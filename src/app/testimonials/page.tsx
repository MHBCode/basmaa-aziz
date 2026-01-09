'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home, Loader2, Send, AlertCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, query, where, getDocs, serverTimestamp, orderBy } from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import type { Comment as Testimonial } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function MissingIndexError({ url }: { url: string }) {
    return (
        <Alert variant="destructive" className="max-w-4xl mx-auto mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Action Required: Create Firestore Index</AlertTitle>
          <AlertDescription>
            <p className="mb-4">
              To fetch testimonials, a specific database index must be created in your Firebase project. This is a one-time setup.
            </p>
            <Button asChild>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="ml-2 h-4 w-4" />
                Click here to create the index
              </a>
            </Button>
            <p className="mt-4 text-sm">After creating the index, it may take a few minutes to become active. Please refresh this page after a few minutes.</p>
          </AlertDescription>
        </Alert>
    );
}


export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [indexCreationUrl, setIndexCreationUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      setIsLoading(true);
      setError(null);
      setIndexCreationUrl(null);
      
      try {
        const testimonialsCol = collection(firestore, 'testimonials');
        const q = query(testimonialsCol, where('status', '==', 'approved'), orderBy('createdAt', 'desc'));

        const testimonialSnapshot = await getDocs(q);
        
        const testimonialList = testimonialSnapshot.docs.map(doc => {
          return { id: doc.id, ...doc.data() } as Testimonial;
        });

        setTestimonials(testimonialList);

      } catch (err: any) {
        if (err.code === 'failed-precondition' && err.message.includes('https://')) {
            const urlMatch = err.message.match(/(https?:\/\/[^\s]+)/);
            if (urlMatch) {
                setIndexCreationUrl(urlMatch[0]);
                setError("A database index is required."); // Set a generic error as the UI is handled by indexCreationUrl
                return;
            }
        }
        setError("We could not fetch the messages. There might be a problem with the server connection.");
        setTestimonials([]);
      } finally {
        setIsLoading(false);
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

    try {
      await addDoc(collection(firestore, 'testimonials'), {
        name,
        message,
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لرسالتك. ستظهر بعد المراجعة.",
      });
      
      setName('');
      setMessage('');
      formRef.current?.reset();

    } catch (err: any) {
      console.error("FIRESTORE SUBMIT ERROR:", err);
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: "حدث خطأ غير متوقع أثناء إرسال رسالتك. الرجاء المحاولة مرة أخرى.",
      });
    } finally {
      setIsSubmitting(false);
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

       {indexCreationUrl && <MissingIndexError url={indexCreationUrl} />}

       {error && !indexCreationUrl && (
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
          !error && <p className="text-center text-muted-foreground">لا توجد رسائل بعد. كن أول من يكتب واحدة!</p>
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
                <span>{isSubmitting ? 'جارٍ الإرسال...' : 'أرسل الرسالة'}</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
