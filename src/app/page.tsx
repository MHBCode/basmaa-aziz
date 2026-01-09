
'use client';

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Brush, Feather, User, Loader2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import LatestTestimonialToast from "@/components/latest-testimonial-toast";

const navItems = [
    { 
        href: '/stories', 
        label: 'القصص', 
        icon: Feather, 
        cardColor: 'bg-accent/40 hover:bg-accent/50 border-accent/30', 
        iconColor: 'bg-accent/20 text-accent' 
    },
    { 
        href: '/books', 
        label: 'كتب', 
        icon: BookOpen, 
        cardColor: 'bg-primary/40 hover:bg-primary/50 border-primary/30', 
        iconColor: 'bg-primary/20 text-primary' 
    },
    { 
        href: '/coloring', 
        label: 'تلوين', 
        icon: Brush, 
        cardColor: 'bg-secondary/40 hover:bg-secondary/50 border-secondary/30', 
        iconColor: 'bg-secondary/20 text-secondary' 
    },
    {
        href: '/about',
        label: 'عن عبد العزيز',
        icon: User,
        cardColor: 'bg-pink-500/[.45] hover:bg-pink-500/[.55] border-pink-500/20',
        iconColor: 'bg-pink-500/20 text-pink-500'
    },
    {
        href: '/testimonials',
        label: 'قالوا عن عبد العزيز',
        icon: Star,
        cardColor: 'bg-yellow-500/[.45] hover:bg-yellow-500/[.55] border-yellow-500/20',
        iconColor: 'bg-yellow-500/20 text-yellow-500'
    }
];

export default function Home() {
  const [isVideoLoading, setIsVideoLoading] = useState(true);

  useEffect(() => {
    // Set a timeout to hide the loader after 5 seconds as a fallback
    const timer = setTimeout(() => {
      setIsVideoLoading(false);
    }, 5000);

    return () => clearTimeout(timer); // Cleanup the timer
  }, []);


  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="fixed inset-0 w-full h-screen z-0">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            onCanPlay={() => setIsVideoLoading(false)}
            src="/azeez v3.mp4"
        >
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

       {isVideoLoading && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      )}

      <div className={cn(
          "relative z-10 flex-grow flex flex-col transition-all duration-500", 
          isVideoLoading ? 'opacity-0' : 'opacity-100'
        )}>
        <header className="p-4">
            <div className="flex justify-start">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Image
                            src="/logoAzeez.jpeg"
                            alt="Balsam Aziz Logo"
                            width={60}
                            height={60}
                            className="rounded-md"
                            priority
                        />
                    </Link>
                    <span className="text-xl font-bold text-white font-headline">بصمة عزيز</span>
                </div>
            </div>
        </header>

        <main className="flex-grow flex items-center justify-center p-4">
            <section className="w-[98%]">
                <div className="container text-center">
                    <div className="flex flex-col items-center">
                        <h1 className="text-4xl md:text-6xl font-bold font-headline text-white leading-tight max-w-4xl">
                            كل سلوكٍ حسن يترك بصمة… وهذه بصمتي
                        </h1>
                        <p className="mt-4 text-lg md:text-xl max-w-2xl text-white/80">
                            مرحباً يا أصدقائي! أنا عبد العزيز سعود الجاسم من قطر وأحب أشارككم قصص مليانة قيم وأخلاق تساعدنا نكون أحسن ونترك بصمة طيبة في حياتنا.
                        </p>
                    </div>
                    
                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
                        {navItems.map((item) => (
                        <Link href={item.href} key={item.href} className="block group">
                            <Card className={cn(
                            "aspect-square flex items-center justify-center transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-xl",
                            "backdrop-blur-sm",
                            item.cardColor
                            )}>
                            <CardContent className="p-6 flex flex-col items-center justify-center gap-6 text-center">
                                <div className={cn("p-5 rounded-full", item.iconColor)}>
                                    <item.icon className="w-16 h-16 md:w-20 md:h-20" />
                                </div>
                                <span className="text-2xl md:text-3xl font-bold font-headline text-white">{item.label}</span>
                            </CardContent>
                            </Card>
                        </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
      </div>
      <LatestTestimonialToast />
    </div>
  );
}
