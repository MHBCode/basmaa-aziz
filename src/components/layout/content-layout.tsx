
import { SiteFooter } from "@/components/layout/footer";

export function ContentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow">{children}</main>
            <SiteFooter />
        </div>
    );
}
