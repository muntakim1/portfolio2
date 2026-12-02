"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/lib/static-data";

export function Education() {
    return (
        <section
            id="education"
            className="border-t border-border/60 py-14 sm:py-16"
        >
            <Container className="max-w-5xl">
                <SectionHeading>Education</SectionHeading>

                <ul className="divide-y divide-border/60">
                    {education.map((item, index) => (
                        <motion.li
                            key={item.institution}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.04 }}
                            className="py-4 first:pt-0"
                        >
                            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                                <div>
                                    <p className="font-medium leading-snug">
                                        {item.degree}
                                    </p>
                                    <p className="text-sm text-primary">
                                        {item.institution}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {item.faculty} · {item.location}
                                    </p>
                                </div>
                                <p className="shrink-0 font-mono text-xs text-muted-foreground sm:text-right">
                                    {item.year}
                                </p>
                            </div>
                            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                                {item.description}
                            </p>
                            <p className="mt-1 text-xs text-accent">
                                {item.highlight}
                            </p>
                        </motion.li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
