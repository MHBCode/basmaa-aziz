
'use client';

import React, { useState, useCallback } from 'react';
import { useResizeObserver } from '@wojtekmaj/react-hooks';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import type { PDFDocumentProxy } from 'pdfjs-dist';

// Set up the worker for pdfjs
if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();
}


const options = {
  cMapUrl: '/cmaps/',
  standardFontDataUrl: '/standard_fonts/',
};

const resizeObserverOptions = {};

type PDFViewerProps = {
  file: string;
};

export default function PdfViewer({ file }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState(1);
  const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>();

  const onResize = useCallback<ResizeObserverCallback>((entries) => {
    const [entry] = entries;
    if (entry) {
      setContainerWidth(entry.contentRect.width);
    }
  }, []);

  useResizeObserver(containerRef, resizeObserverOptions, onResize);

  function onDocumentLoadSuccess({ numPages: nextNumPages }: PDFDocumentProxy): void {
    setNumPages(nextNumPages);
  }

  function goToPreviousPage() {
    setPageNumber((prevPageNumber) => Math.max(prevPageNumber - 1, 1));
  }

  function goToNextPage() {
    setPageNumber((prevPageNumber) => Math.min(prevPageNumber + 1, numPages || 1));
  }

  const encodedUrl = encodeURI(file);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-4xl" ref={setContainerRef}>
        <Document
          file={encodedUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          options={options}
          loading={<div className='flex justify-center items-center h-96'><Loader2 className='h-8 w-8 animate-spin' /></div>}
          error={<div className='text-center text-red-500'>فشل تحميل ملف PDF. يرجى التأكد من صحة الرابط.</div>}
        >
          <Page pageNumber={pageNumber} width={containerWidth} />
        </Document>
      </div>

      {numPages && (
        <div className="flex items-center justify-center gap-4">
          <Button onClick={goToPreviousPage} disabled={pageNumber <= 1} variant="outline">
            <ChevronRight className="h-4 w-4" />
            <span>السابق</span>
          </Button>
          <p className="text-sm text-muted-foreground tabular-nums">
            صفحة {pageNumber} من {numPages}
          </p>
          <Button onClick={goToNextPage} disabled={pageNumber >= numPages} variant="outline">
            <span>التالي</span>
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
