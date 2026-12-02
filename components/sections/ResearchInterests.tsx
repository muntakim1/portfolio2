"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { researchInterests } from "@/lib/static-data";

export function ResearchInterests() {
    return (
        <section id="research" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>Research</SectionHeading>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-foreground/85"
                >
                    <p>
                        My research develops reproducible machine-learning systems
                        for securing networked cyber-physical infrastructure. I am
                        particularly interested in how learning methods behave when
                        labels are scarce, protocols change, and adversaries adapt —
                        and in how decision systems can remain safe under those
                        conditions.
                    </p>
                    <p>
                        I organise this work around six connected thrusts, spanning
                        AI-enabled systems security, privacy-preserving traffic
                        analysis, robust detection, safe optimisation, quantum-safe
                        networking, and reproducible research software.
                    </p>
                </motion.div>

                <div className="mt-9 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                    {researchInterests.map((interest, index) => (
                        <motion.div
                            key={interest.title}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: index * 0.04 }}
                        >
                            <div className="flex items-baseline gap-3">
                                <span className="font-mono text-xs text-primary">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3 className="font-serif text-lg font-semibold leading-snug">
                                    {interest.title}
                                </h3>
                            </div>
                            <p className="mt-1.5 pl-7 text-sm leading-relaxed text-muted-foreground">
                                {interest.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
