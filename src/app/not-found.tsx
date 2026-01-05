import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[60vh] text-center py-12">
      <h1 className="text-9xl font-bold text-primary">404</h1>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-accent">الصفحة غير موجودة</h2>
      <p className="mt-2 text-lg text-muted-foreground">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">العودة إلى الصفحة الرئيسية</Link>
      </Button>
    </div>
  )
}
