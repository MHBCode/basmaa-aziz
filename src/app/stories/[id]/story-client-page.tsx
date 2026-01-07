
'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Home, Loader2, ZoomIn, ZoomOut } from 'lucide-react';
import type { Story } from '@/lib/types';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type StoryClientPageProps = {
  story: Story;
};

function TraditionalStory({ story }: StoryClientPageProps) {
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

function PdfStory({ story }: StoryClientPageProps) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [isLoading, setIsLoading] = useState(true);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
    setIsLoading(false);
  }

  const goToPrevPage = () => setPageNumber(prev => Math.max(prev - 1, 1));
  const goToNextPage = () => setPageNumber(prev => Math.min(prev + 1, numPages || 1));

  const zoomIn = () => setScale(prev => Math.min(prev + 0.2, 2));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.5));
  
  const encodedPdfUrl = story.pdfURL ? encodeURI(story.pdfURL) : undefined;

  return (
    <div className='flex flex-col items-center w-full'>
      <div className='relative w-full overflow-auto' style={{ WebkitOverflowScrolling: 'touch' }}>
        <Document
          file={encodedPdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<div className='flex justify-center items-center h-96'><Loader2 className='h-8 w-8 animate-spin' /></div>}
          onLoadError={(error) => {
            console.error(error);
            setIsLoading(false);
          }}
        >
          <Page pageNumber={pageNumber} scale={scale} renderTextLayer={false} />
        </Document>
      </div>

      <div className='mt-8 flex items-center justify-center gap-x-2 md:gap-x-4 sticky bottom-4 z-20 bg-card/80 backdrop-blur-sm p-2 rounded-full border shadow-lg'>
        <Button onClick={zoomOut} disabled={scale <= 0.5} variant="outline" size="icon">
          <ZoomOut className='h-4 w-4' />
        </Button>
        <Button onClick={goToPrevPage} disabled={pageNumber <= 1} variant="outline">
          <ArrowRight className='h-4 w-4 ml-1' />
          <span>السابق</span>
        </Button>
        <div className="py-2 text-center text-sm text-muted-foreground tabular-nums px-2">
          صفحة {pageNumber} من {numPages || '...'}
        </div>
        <Button onClick={goToNextPage} disabled={!numPages || pageNumber >= numPages} variant="outline">
           <span>التالي</span>
           <ArrowLeft className='h-4 w-4 mr-1' />
        </Button>
        <Button onClick={zoomIn} disabled={scale >= 2} variant="outline" size="icon">
          <ZoomIn className='h-4 w-4' />
        </Button>
      </div>
    </div>
  );
}

export default function StoryClientPage({ story }: StoryClientPageProps) {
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
