import { ContentLayout } from "@/components/layout/content-layout";

export default function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ContentLayout>{children}</ContentLayout>;
}
