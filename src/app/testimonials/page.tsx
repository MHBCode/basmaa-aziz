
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
      setIsLoading(true);
      setError(null);
      try {
        const testimonialsCol = collection(firestore, 'testimonials');
        const q = query(testimonialsCol, where('status', '==', 'approved'), orderBy('createdAt', 'desc'));

        const testimonialSnapshot = await getDocs(q);
        
        const testimonialList = testimonialSnapshot.docs.map(doc => {
          return { id: doc.id, ...doc.data() } as Testimonial;
        });

        setTestimonials(testimonialList);

      } catch (err: any) {
        console.error("FIRESTORE FETCH ERROR:", err);
        if (err.code === 'failed-precondition') {
             setError("The database query failed because of a missing index. Please create the required index in your Firebase console. The link to create it can be found in your browser's developer console logs.");
        } else {
             setError("We could not fetch the messages. There might be a problem with the server connection.");
        }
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
        title: "Error",
        description: "Please fill out all fields.",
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
        title: "Successfully submitted!",
        description: "Thank you for your message. It will appear after it has been reviewed.",
      });
      
      setName('');
      setMessage('');
      formRef.current?.reset();

    } catch (err: any) {
      console.error("FIRESTORE SUBMIT ERROR:", err);
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "An unexpected error occurred while submitting your message. Please try again.",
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
            <span>Home</span>
          </Link>
        </Button>
      </div>

       {error && (
        <Alert variant="destructive" className="max-w-4xl mx-auto mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Messages</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <PageHeader
        title="Friend's Messages"
        description="Read messages left by friends and visitors, and leave your own mark."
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
          !error && <p className="text-center text-muted-foreground">No messages yet. Be the first to write one!</p>
        )}
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-6 font-headline text-primary">Add Your Message</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-right text-muted-foreground">Name</label>
                <Input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  placeholder="Your name"
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-right text-muted-foreground">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={2000}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="bg-background"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full text-lg" size="lg">
                {isSubmitting ? <Loader2 className="ml-2 h-5 w-5 animate-spin" /> : <Send className="ml-2 h-5 w-5" />}
                <span>{isSubmitting ? 'Submitting...' : 'Send Message'}</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
