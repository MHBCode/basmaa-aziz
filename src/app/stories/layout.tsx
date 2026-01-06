import { ContentLayout } from "@/components/layout/content-layout";

export default function StoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ContentLayout>{children}</ContentLayout>;
}
