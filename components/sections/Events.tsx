"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { acknowledgment, events } from "@/lib/static-data";
import { basePath } from "@/lib/site";

export function Events() {
    const [activeEvent, setActiveEvent] = useState<number | null>(null);
    const [activePhoto, setActivePhoto] = useState(0);

    const openEvent = (index: number) => {
        setActiveEvent(index);
        setActivePhoto(0);
    };
    const closeEvent = useCallback(() => setActiveEvent(null), []);

    const event = activeEvent !== null ? events[activeEvent] : null;

    const next = useCallback(() => {
        if (!event) return;
        setActivePhoto((photo) => (photo + 1) % event.photos.length);
    }, [event]);

    const prev = useCallback(() => {
        if (!event) return;
        setActivePhoto(
            (photo) => (photo - 1 + event.photos.length) % event.photos.length
        );
    }, [event]);

    useEffect(() => {
        if (activeEvent === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeEvent();
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [activeEvent, closeEvent, next, prev]);

    return (
        <section id="activities" className="border-t border-border/60 py-14 sm:py-16">
            <Container className="max-w-5xl">
                <SectionHeading>Activities</SectionHeading>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    Selected moments from conferences, exhibitions, and the research
                    community.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {events.map((item, index) => (
                        <motion.button
                            key={item.slug}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.04 }}
                            onClick={() =>
                                item.photos.length > 0 && openEvent(index)
                            }
                            disabled={item.photos.length === 0}
                            className="group overflow-hidden rounded-md border border-border bg-card text-left transition-colors hover:border-primary/40 disabled:cursor-not-allowed"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                                <Image
                                    src={`${basePath}${item.cover}`}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                            <div className="p-4">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                                    {item.tag} · {item.date}
                                </p>
                                <h3 className="mt-1 font-serif text-base font-semibold leading-snug">
                                    {item.title}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {item.venue}
                                </p>
                            </div>
                        </motion.button>
                    ))}
                </div>

                <div className="mt-8 overflow-hidden rounded-md border border-border bg-card">
                    <div className="grid md:grid-cols-[minmax(0,1fr)_18rem]">
                        <div className="flex flex-col justify-center p-5 sm:p-6">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                                Special thanks · {acknowledgment.title}
                            </p>
                            {acknowledgment.paragraphs.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                        <div className="border-t border-border md:border-l md:border-t-0">
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                                <Image
                                    src={`${basePath}${acknowledgment.image}`}
                                    alt={acknowledgment.imageAlt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 18rem"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                    <p className="border-t border-border px-5 py-2 text-xs text-muted-foreground">
                        {acknowledgment.caption}
                    </p>
                </div>
            </Container>

            <AnimatePresence>
                {event && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeEvent}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                    >
                        <button
                            onClick={closeEvent}
                            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                            aria-label="Close"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                prev();
                            }}
                            className="absolute left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:left-8"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                next();
                            }}
                            className="absolute right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:right-8"
                            aria-label="Next"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>

                        <motion.div
                            key={activePhoto}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-md bg-card"
                        >
                            <div className="relative aspect-[16/10] w-full bg-black">
                                <Image
                                    src={`${basePath}${event.photos[activePhoto]}`}
                                    alt={`${event.title} — photo ${activePhoto + 1}`}
                                    fill
                                    sizes="100vw"
                                    className="object-contain"
                                />
                            </div>
                            <div className="p-5">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <h3 className="font-serif text-lg font-semibold">
                                            {event.title}
                                        </h3>
                                        <p className="text-xs text-muted-foreground">
                                            {event.venue} · {event.date}
                                        </p>
                                    </div>
                                    <span className="font-mono text-xs text-muted-foreground">
                                        {activePhoto + 1} / {event.photos.length}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
