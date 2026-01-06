import { ContentLayout } from "@/components/layout/content-layout";

export default function ColoringLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ContentLayout>{children}</ContentLayout>;
}
