import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    children: React.ReactNode;
    className?: string;
}

export function SectionHeading({ children, className }: SectionHeadingProps) {
    return (
        <div className={cn("mb-7", className)}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
                {children}
            </h2>
            <div className="mt-3 h-px w-12 bg-primary/50" />
        </div>
    );
}
