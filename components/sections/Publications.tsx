"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { patents, personalInfo, publications } from "@/lib/static-data";

function Authors({ authors }: { authors: string }) {
    const needle = "Rahaman, M.";
    if (!authors.includes(needle)) return <>{authors}</>;

    const parts = authors.split(needle);
    return (
        <>
            {parts.map((part, index) => (
                <span key={index}>
                    {part}
                    {index < parts.length - 1 && (
                        <strong className="font-semibold text-foreground">
                            {needle}
                        </strong>
                    )}
                </span>
            ))}
        </>
    );
}

export function Publications() {
    return (
        <section
            id="publications"
            className="border-t border-border/60 py-14 sm:py-16"
        >
            <Container className="max-w-5xl">
                <SectionHeading>Publications</SectionHeading>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    Peer-reviewed articles, conference papers, and manuscripts on
                    encrypted-traffic analysis, robust learning, and quantum-safe
                    networking. A complete record is available on{" "}
                    <a
                        href={personalInfo.orcidUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline"
                    >
                        ORCID
                    </a>
                    .
                </p>

                <ol className="mt-7 space-y-7">
                    {publications.map((pub, index) => {
                        const published = pub.status
                            .toLowerCase()
                            .includes("published");
                        return (
                            <motion.li
                                key={pub.title}
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.3,
                                    delay: Math.min(index * 0.03, 0.2),
                                }}
                                className="grid gap-x-4 gap-y-1 sm:grid-cols-[2rem_1fr]"
                            >
                                <span className="font-mono text-sm leading-6 text-primary/80">
                                    [{index + 1}]
                                </span>

                                <div>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <span
                                            className={`font-mono text-[10px] uppercase tracking-wider ${
                                                published
                                                    ? "text-primary"
                                                    : "text-accent"
                                            }`}
                                        >
                                            {pub.status}
                                        </span>
                                        <span className="font-mono text-xs text-muted-foreground">
                                            {pub.year}
                                        </span>
                                    </div>

                                    <h3 className="mt-1 font-serif text-[17px] font-semibold leading-snug">
                                        {pub.url && pub.url !== "#" ? (
                                            <a
                                                href={pub.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="hover:text-primary hover:underline"
                                            >
                                                {pub.title}
                                            </a>
                                        ) : (
                                            pub.title
                                        )}
                                    </h3>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        <Authors authors={pub.authors} />
                                    </p>
                                    <p className="text-sm italic text-foreground/65">
                                        {pub.venue}
                                    </p>

                                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs">
                                        {pub.url && pub.url !== "#" && (
                                            <a
                                                href={pub.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 text-primary hover:underline"
                                            >
                                                {pub.url.includes("doi.org")
                                                    ? "DOI"
                                                    : "Paper"}
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        )}
                                    </div>

                                    <details className="group mt-2">
                                        <summary className="inline-flex cursor-pointer list-none font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
                                            Abstract
                                        </summary>
                                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                                            {pub.description}
                                        </p>
                                    </details>
                                </div>
                            </motion.li>
                        );
                    })}
                </ol>

                <div className="mt-9 border-t border-border/60 pt-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                        Patent
                    </p>
                    {patents.map((patent) => (
                        <div key={patent.title} className="mt-2">
                            <h3 className="font-serif text-[17px] font-semibold leading-snug">
                                {patent.title}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {patent.inventor} · {patent.status} · {patent.year}
                            </p>
                            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                                {patent.description}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
