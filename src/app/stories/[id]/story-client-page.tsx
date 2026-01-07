
'use client';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, Download } from 'lucide-react';
import type { Story } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';

function TraditionalStory({ story }: { story: Story }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <Carousel setApi={setApi} className="w-full" dir="rtl" opts={{ direction: 'rtl' }}>
      <CarouselContent>
        {story.pages?.map((page, index) => {
          return (
            <CarouselItem key={index}>
              <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90 font-body leading-relaxed text-lg text-justify flex flex-col items-center justify-center min-h-[300px] text-right gap-4">
                {page.type === 'text' && <p>{page.content}</p>}
                {page.type === 'image' && (
                  <div className='relative w-full aspect-video rounded-lg overflow-hidden shadow-md'>
                    <Image
                      src={page.content}
                      alt={`Image for page ${index + 1}`}
                      fill
                      className='object-cover'
                      sizes='(max-width: 768px) 90vw, 80vw'
                    />
                  </div>
                )}
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className='mt-8 flex items-center justify-center gap-x-4'>
        <CarouselPrevious />
        <div className="py-2 text-center text-sm text-muted-foreground tabular-nums">
          صفحة {current} من {count}
        </div>
        <CarouselNext />
      </div>
    </Carousel>
  );
}

function PdfStory({ story }: { story: Story }) {
  if (!story.pdfURL) {
    return <p className="text-center text-muted-foreground">ملف القصة غير متوفر.</p>;
  }
  return (
      <div className="w-full flex flex-col items-center justify-center min-h-[400px] text-center gap-4 p-8 border rounded-lg bg-muted/40">
          <h3 className="text-xl font-bold font-headline">هذه القصة متاحة كملف PDF</h3>
          <p className="text-muted-foreground">
              لعرض القصة، يرجى تحميل الملف.
          </p>
          <Button asChild>
              <a href={story.pdfURL} download target="_blank">
                  <Download className="ml-2 h-4 w-4" />
                  تحميل القصة
              </a>
          </Button>
      </div>
  );
}

export default function StoryClientPage({ story }: { story: Story }) {
  return (
    <div className="bg-background overflow-x-hidden">
      <div className="relative h-96">
        {story.coverImageURL && (
          <Image
            src={story.coverImageURL}
            alt={story.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute top-4 right-4 z-10">
          <Button asChild variant="outline" size="icon" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
            <Link href="/">
              <Home className="h-4 w-4" />
              <span className="sr-only">Home</span>
            </Link>
          </Button>
        </div>
        <div className="absolute top-4 left-4 z-10">
          <Button asChild variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
            <Link href="/stories">
              <span>العودة</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="-mt-48 relative z-10 pb-24">
        <div className="w-[94vw] mx-auto">
          <div className="bg-card shadow-2xl rounded-xl p-4 md:p-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary text-center mb-8">{story.title}</h1>
            {story.pdfURL ? <PdfStory story={story} /> : <TraditionalStory story={story} />}
          </div>
        </div>
      </div>
    </div>
  );
}
