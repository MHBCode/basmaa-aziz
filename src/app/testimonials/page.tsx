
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

const API_URL = '/api/testimonials';
const API_KEY = '7fa82a77-29c4-4dba-a831-9ecdee5bebfa';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const fetchTestimonials = async () => {
    const traceId = `GET-${Date.now()}`;
    console.log(`[${traceId}] Fetching testimonials from proxy:`, API_URL);
  
    try {
      setIsLoading(true);
  
      const response = await fetch(API_URL, {
        method: "GET",
        cache: "no-store",
      });
  
      console.log(`[${traceId}] Proxy response status=`, response.status, response.statusText);
  
      if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
            errorData = JSON.parse(errorText);
        } catch (e) {
            errorData = { error: 'Failed to parse error response from server.', details: errorText };
        }
        console.error(`[${traceId}] Received non-ok response from proxy:`, errorData);
        throw new Error(`Server responded with ${response.status}: ${errorData.error || 'Unknown server error.'}`);
      }

      const result = await response.json();
      console.log(`[${traceId}] Parsed proxy result:`, result);
  
      if (!result?.ok) {
        throw new Error(result?.error || "GET request failed with ok:false");
      }
  
      if (Array.isArray(result.data)) {
        const sortedData = result.data.sort((a: Testimonial, b: Testimonial) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setTestimonials(sortedData);
      } else {
        setTestimonials([]);
      }
    } catch (error: any) {
      console.error(`[${traceId}] Failed to fetch testimonials:`, error);
      toast({
        variant: "destructive",
        title: "خطأ في تحميل الرسائل",
        description: "لم نتمكن من الاتصال بالخادم. الرجاء المحاولة مرة أخرى لاحقًا.",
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
  
    const traceId = `POST-${Date.now()}`;
    console.log(`[${traceId}] Submitting testimonial to proxy...`);
    console.log(`[${traceId}] name length=`, name.trim().length, "message length=", message.trim().length);
  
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
      const payload = { name: name.trim(), message: message.trim() };
      console.log(`[${traceId}] Proxy POST payload:`, payload);
  
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": API_KEY,
        },
        body: JSON.stringify(payload),
        cache: 'no-store',
      });
  
      console.log(`[${traceId}] Proxy response status=`, response.status, response.statusText);
      
      if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
            errorData = JSON.parse(errorText);
        } catch (e) {
            errorData = { error: 'Failed to parse error response from server.', details: errorText };
        }
        console.error(`[${traceId}] Received non-ok response from proxy on POST:`, errorData);
        throw new Error(`Server responded with ${response.status}: ${errorData.error || 'Unknown server error.'}`);
      }

      const result = await response.json();
      console.log(`[${traceId}] Parsed proxy result:`, result);
  
      if (!result?.ok) {
        throw new Error(result?.error || "Submission failed with ok:false");
      }
  
      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لك على رسالتك.",
      });
  
      setName("");
      setMessage("");
  
      // Immediately refresh list
      fetchTestimonials();
  
    } catch (error: any) {
      console.error(`[${traceId}] Failed to submit testimonial:`, error);
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: "لم نتمكن من إرسال رسالتك. الرجاء المحاولة مرة أخرى لاحقًا.",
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-foreground">الاسم</label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">الرسالة</label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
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
