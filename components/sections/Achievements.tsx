"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { achievements } from "@/lib/static-data";

export function Achievements() {
    return (
        <section id="awards" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>Awards &amp; Honors</SectionHeading>

                <ul className="divide-y divide-border/60">
                    {achievements.map((award, index) => (
                        <motion.li
                            key={award.title}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.03 }}
                            className="grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-5"
                        >
                            <span className="font-mono text-xs text-muted-foreground sm:pt-0.5">
                                {award.year}
                            </span>
                            <div>
                                <p className="font-medium leading-snug">
                                    {award.title}
                                </p>
                                <p className="text-sm text-primary">
                                    {award.organization}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    {award.description}
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
