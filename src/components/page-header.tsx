type PageHeaderProps = {
    title: string;
    description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
    return (
        <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline text-primary">{title}</h2>
            {description && <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">{description}</p>}
        </div>
    );
}
