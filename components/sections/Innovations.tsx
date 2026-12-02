"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { researchSoftware } from "@/lib/static-data";

export function Innovations() {
    return (
        <section id="software" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>Research Software</SectionHeading>

                <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
                    Research software and testbeds that support reproducible
                    evaluation of encrypted-traffic intelligence, robust detection,
                    and quantum-safe service management.
                </p>

                <ul className="mt-7 divide-y divide-border/60">
                    {researchSoftware.map((item, index) => (
                        <motion.li
                            key={item.title}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.04 }}
                            className="py-5 first:pt-0"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h3 className="font-serif text-lg font-semibold leading-snug">
                                    {item.title}
                                </h3>
                                <span className="font-mono text-xs text-muted-foreground">
                                    {item.year}
                                </span>
                            </div>
                            <p className="mt-0.5 text-sm font-medium text-primary">
                                {item.subtitle}
                            </p>
                            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                                {item.summary}
                            </p>

                            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                                {item.tags.map((tag) => (
                                    <span key={tag} className="font-mono">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {item.url !== "#" && (
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                                >
                                    {item.url.startsWith("mailto:")
                                        ? "Request demo or access"
                                        : "View code"}
                                    <ArrowUpRight className="h-3 w-3" />
                                </a>
                            )}
                        </motion.li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
