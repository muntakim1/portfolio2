"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/lib/static-data";

const labels: Record<keyof typeof skills, string> = {
    securityNetworking: "Security & Networking",
    optimization: "Optimization & Decision Science",
    aiml: "Machine Learning & Deep Learning",
    languages: "Languages",
    frameworks: "Frameworks",
    edgeMlops: "Edge & MLOps",
    cloudData: "Cloud & Data",
    genai: "Generative AI & LLMs",
};

export function TechnicalExpertise() {
    return (
        <section id="skills" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>Technical Skills</SectionHeading>

                <dl className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
                    {(Object.keys(skills) as Array<keyof typeof skills>).map(
                        (key, index) => (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 8 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.3,
                                    delay: Math.min(index * 0.03, 0.2),
                                }}
                            >
                                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                                    {labels[key]}
                                </dt>
                                <dd className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                                    {skills[key].join(" · ")}
                                </dd>
                            </motion.div>
                        )
                    )}
                </dl>
            </Container>
        </section>
    );
}
