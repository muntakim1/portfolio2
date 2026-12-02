"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, MapPin, Mail } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { personalInfo } from "@/lib/static-data";
import { basePath } from "@/lib/site";

export function Hero() {
    return (
        <section id="about" className="pt-10 pb-14 sm:pt-16 sm:pb-20">
            <Container className="max-w-5xl">
                <div className="grid gap-10 md:grid-cols-[1fr_15rem] md:items-start md:gap-14">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                            {personalInfo.roleShort}
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                            {personalInfo.name}
                        </h1>

                        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                            {personalInfo.role}
                            <br />
                            <span className="text-foreground/80">
                                {personalInfo.affiliation}
                            </span>
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                            {personalInfo.socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                                    rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                                >
                                    <social.icon className="h-3.5 w-3.5" />
                                    {social.name}
                                </a>
                            ))}
                        </div>

                        <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-foreground/85">
                            {personalInfo.bio.map((paragraph) => (
                                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                            ))}
                        </div>

                        <div className="mt-7 border-l-2 border-primary/70 bg-primary/5 px-4 py-3">
                            <p className="text-sm leading-relaxed text-foreground/80">
                                {personalInfo.availability}
                            </p>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href={personalInfo.cv}
                                download
                                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                                <ArrowDownToLine className="h-4 w-4" />
                                Download CV
                            </a>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                <Mail className="h-4 w-4" />
                                Email me
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mx-auto w-full max-w-[15rem] md:mx-0"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-muted">
                            <Image
                                src={`${basePath}${personalInfo.image}`}
                                alt={personalInfo.name}
                                fill
                                sizes="240px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                            <p className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3 w-3" />
                                {personalInfo.location}
                            </p>
                            <p className="font-mono">{personalInfo.email}</p>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
