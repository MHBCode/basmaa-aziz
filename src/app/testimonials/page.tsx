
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
      console.error("Failed to fetch testimonials:", error);
      toast({
        variant: "destructive",
        title: "خطأ في التحميل",
        description: error.message || "لم نتمكن من تحميل الرسائل. الرجاء المحاولة مرة أخرى.",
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
      });
  
      console.log(`[${traceId}] Proxy response status=`, response.status, response.statusText);
  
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
  
    } catch (error: any