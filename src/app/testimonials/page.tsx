
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Home, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

type Testimonial = {
  name: string;
  message: string;
  created_at: string;
};

// The direct URL to your Google Apps Script
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxVNGeSWkTnmoOdtsw6QoNYe9555JeTDO_Be1KJ9C7zfU-62Ya0xwQPzOZyfEjd5w4y/exec';
const API_KEY = '7fa82a77-29c4-4dba-a831-9ecdee5bebfa'; // This will now be sent in the form data

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const fetchTestimonials = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(SCRIPT_URL);
      const result = await response.json();
      
      if (result.ok && Array.isArray(result.data)) {
        const sortedData = result.data.sort((a: Testimonial, b: Testimonial) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setTestimonials(sortedData);
      } else {
        throw new Error(result.error || 'Failed to fetch testimonials');
      }
    } catch (error: any) {
      console.error("Failed to fetch testimonials:", error);
      toast({
        variant: "destructive",
        title: "خطأ في تحميل الرسائل",
        description: "لم نتمكن من جلب الرسائل. قد تكون هناك مشكلة في الاتصال بالخادم.",
      });
      setTestimonials([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    
    const formData = new FormData(formRef.current);
    // Manually append the API key as it's not a form field
    formData.append('apiKey', API_KEY);

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: formData,
        mode: 'no-cors', // Important for cross-origin requests that don't need to read the response
      });

      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لك على رسالتك. ستظهر بعد المراجعة.",
      });
      
      formRef.current.reset();
      
      // We can't know for sure if it was successful with no-cors,
      // but we optimistically refetch
      setTimeout(() => {
        fetchTestimonials();
      }, 1000);

    } catch (error) {
      console.error("Submission error:", error);
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: "حدث خطأ غير متوقع أثناء إرسال رسالتك.",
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

      <PageHeader
        title="ماذا يقولون عن عبدالعزيز"
        description="اقرأ الرسائل التي تركها الأصدقاء والزوار."
      />

      <div className="max-w-4xl mx-auto mt-12">
        {isLoading ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : testimonials.length > 0 ? (
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/80">
                <CardContent className="p-6">
                  <p className="font-bold text-lg text-primary">{testimonial.name}</p>
                  <p className="mt-2 text-foreground/80 whitespace-pre-wrap">{testimonial.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">لا توجد رسائل بعد. كن أول من يكتب رسالة!</p>
        )}
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Card>
          <CardContent className="p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-foreground">الاسم</label>
                <Input
                  id="name"
                  name="name"
                  maxLength={80}
                  required
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">الرسالة</label>
                <Textarea
                  id="message"
                  name="message"
                  maxLength={2000}
                  required
                  rows={5}
                  className="bg-background"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>{isSubmitting ? 'جاري الإرسال...' : 'إرسال'}</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
