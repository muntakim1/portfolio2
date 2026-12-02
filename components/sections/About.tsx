"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/static-data";

type Experience = (typeof experiences)[number];

function ExperienceList({ items }: { items: Experience[] }) {
    return (
        <ul className="divide-y divide-border/60">
            {items.map((exp, index) => (
                <motion.li
                    key={`${exp.company}-${exp.period}`}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    className="py-4 first:pt-0"
                >
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <div>
                            <p className="font-medium leading-snug">{exp.role}</p>
                            <p className="text-sm text-primary">{exp.company}</p>
                        </div>
                        <p className="shrink-0 font-mono text-xs text-muted-foreground sm:text-right">
                            {exp.period}
                            <span className="block opacity-70">{exp.location}</span>
                        </p>
                    </div>
                    <ul className="mt-2 space-y-1">
                        {exp.highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-accent/70"
                            >
                                {highlight}
                            </li>
                        ))}
                    </ul>
                </motion.li>
            ))}
        </ul>
    );
}

export function About() {
    const research = experiences.filter((exp) => exp.type === "research");
    const industry = experiences.filter((exp) => exp.type === "industry");

    return (
        <section
            id="experience"
            className="border-t border-border/60 py-14 sm:py-16"
        >
            <Container className="max-w-5xl">
                <SectionHeading>Experience</SectionHeading>

                <div className="space-y-8">
                    <div>
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                            Research
                        </p>
                        <ExperienceList items={research} />
                    </div>

                    <div>
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                            Industry
                        </p>
                        <ExperienceList items={industry} />
                    </div>
                </div>
            </Container>
        </section>
    );
}
