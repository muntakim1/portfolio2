import { personalInfo } from "@/lib/static-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Footer() {
    return (
        <footer
            id="contact"
            className="border-t border-border/60 bg-muted/30 py-14 sm:py-16"
        >
            <Container className="max-w-5xl">
                <SectionHeading>Contact</SectionHeading>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    The best way to reach me is by email. I am happy to discuss
                    research collaborations, PhD opportunities, and applied AI
                    projects.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-primary hover:underline"
                    >
                        {personalInfo.email}
                    </a>
                    <span className="text-muted-foreground">
                        {personalInfo.location}
                    </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {personalInfo.socials.map((social) => (
                        <a
                            key={social.name}
                            href={social.href}
                            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                            rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                        >
                            <social.icon className="h-3.5 w-3.5" />
                            {social.name}
                        </a>
                    ))}
                    <a
                        href={personalInfo.cv}
                        download
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                    >
                        CV
                    </a>
                </div>

                <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border/60 pt-5 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        &copy; {new Date().getFullYear()} {personalInfo.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
                        Last updated December 2026
                    </p>
                </div>
            </Container>
        </footer>
    );
}
