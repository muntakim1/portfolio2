"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { news } from "@/lib/static-data";

export function News() {
    return (
        <section id="news" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>News</SectionHeading>

                <ul className="divide-y divide-border/60">
                    {news.map((item, index) => (
                        <motion.li
                            key={`${item.date}-${index}`}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.03 }}
                            className="grid gap-1 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-5"
                        >
                            <span className="font-mono text-xs text-muted-foreground sm:pt-0.5">
                                {item.date}
                            </span>
                            <p className="text-sm leading-relaxed text-foreground/85">
                                <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-primary">
                                    {item.category}
                                </span>
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-primary hover:underline"
                                    >
                                        {item.text}
                                    </a>
                                ) : (
                                    item.text
                                )}
                            </p>
                        </motion.li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
