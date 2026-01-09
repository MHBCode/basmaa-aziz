
'use client';

import React, { useState, useEffect } from 'react';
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

const API_URL = 'https://script.google.com/macros/s/AKfycbxVNGeSWkTnmoOdtsw6QoNYe9555JeTDO_Be1KJ9C7zfU-62Ya0xwQPzOZyfEjd5w4y/exec';
const API_KEY = '7fa82a77-29c4-4dba-a831-9ecdee5bebfa';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const fetchTestimonials = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_URL);
      const result = await response.json();
      if (result.ok && Array.isArray(result.data)) {
        // Sort newest first
        const sortedData = result.data.sort((a: Testimonial, b: Testimonial) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setTestimonials(sortedData);
      }
    } catch (error) {
      console.error("Failed to fetch testimonials:", error);
      toast({
        variant: "destructive",
        title: "خطأ في التحميل",
        description: "لم نتمكن من تحميل الرسائل. الرجاء المحاولة مرة أخرى.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast({
        variant: "destructive",
        title: "حقول فارغة",
        description: "الرجاء تعبئة حقلي الاسم والرسالة.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
          'X-Api-Key': API_KEY,
        },
        body: JSON.stringify({ name, message }),
      });
      
      // Since mode is 'no-cors', we can't read the response body.
      // We will assume success if the request doesn't throw an error.
      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لك على رسالتك. ستظهر بعد المراجعة.",
      });
      setName('');
      setMessage('');
      // Optimistically add to list or just wait for next full refresh
      setTimeout(() => fetchTestimonials(), 2000); // Re-fetch after a short delay

    } catch (error: any) {
      console.error("Failed to submit testimonial:", error);
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: error.message || "لم نتمكن من إرسال رسالتك. الرجاء المحاولة مرة أخرى.",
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
        description="آراء وانطباعات من شخصيات ومؤسسات حول مبادرات عبد العزيز."
      />
      
      <div className="mt-12 max-w-3xl mx-auto space-y-8">
        {isLoading ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : testimonials.length > 0 && (
          <div className="space-y-6">
            {testimonials.map((item, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <p className="font-bold text-lg text-primary font-headline">{item.name}</p>
                  <p className="mt-2 text-foreground/80 whitespace-pre-wrap">{item.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Card className="shadow-lg">
          <CardContent className="p-6">
            <h3 className="text-2xl font-bold text-center mb-6 font-headline">اترك رسالة لعبد العزيز</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="font-medium">الاسم</label>
                <Input 
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required 
                  placeholder="اسمك الكريم"
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="font-medium">الرسالة</label>
                <Textarea 
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={2000}
                  required
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                  className="bg-background/50"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="ml-2 h-4 w-4" />
                    إرسال
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
