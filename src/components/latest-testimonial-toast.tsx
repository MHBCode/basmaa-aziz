
'use client';

import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import type { Comment as Testimonial } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Star, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function LatestTestimonialToast() {
  const [testimonial, setTestimonial] = useState<Testimonial | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const fetchLatestTestimonial = async () => {
      try {
        const testimonialsCol = collection(firestore, 'testimonials');
        const q = query(
          testimonialsCol,
          where('status', '==', 'approved'),
          orderBy('createdAt', 'desc'),
          limit(1)
        );
        const testimonialSnapshot = await getDocs(q);

        if (!testimonialSnapshot.empty) {
          const latest = { id: testimonialSnapshot.docs[0].id, ...testimonialSnapshot.docs[0].data() } as Testimonial;
          setTestimonial(latest);
          // Add a delay before showing the toast to make it less intrusive
          setTimeout(() => setIsVisible(true), 2000);
        }
      } catch (error) {
        // It's okay if this fails, we just won't show the toast.
        // Console logging for debugging purposes.
        console.error("Could not fetch latest testimonial for toast:", error);
      }
    };

    fetchLatestTestimonial();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 3000); // Hide after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!testimonial) {
    return null;
  }

  return (
    <div className={cn(
      "fixed bottom-4 sm:bottom-6 right-4 sm:right-6 w-[calc(100%-2rem)] sm:max-w-sm z-50 transition-all duration-500 ease-in-out",
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-[110%] opacity-0'
    )}>
        <Card className="shadow-2xl bg-card/80 backdrop-blur-md border-primary/20">
             <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsVisible(false)
                }}
                className="absolute top-2 left-2 p-1 rounded-full text-muted-foreground hover:bg-muted/50 transition-colors"
            >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </button>
             <Link href="/testimonials">
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-yellow-500/20 text-yellow-500 p-2 rounded-full">
                            <Star className="h-6 w-6" />
                        </div>
                        <div className="pr-4">
                            <p className="font-bold text-foreground font-headline">أحدث رسالة من الأصدقاء</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                <span className='font-semibold text-foreground/90'>{testimonial.name}:</span> {testimonial.message.substring(0, 70)}...
                            </p>
                             <p className="text-xs text-primary mt-2 font-semibold">اضغط لعرض المزيد</p>
                        </div>
                    </div>
                </CardContent>
            </Link>
        </Card>
    </div>
  );
}

