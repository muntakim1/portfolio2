"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/lib/static-data";

const navItems = [
    { name: "About", href: "/#about" },
    { name: "Research", href: "/#research" },
    { name: "News", href: "/#news" },
    { name: "Publications", href: "/#publications" },
    { name: "Software", href: "/#software" },
    { name: "Service", href: "/#service" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={cn(
                "sticky top-0 z-50 w-full border-b transition-colors",
                scrolled
                    ? "border-border/70 bg-background/90 backdrop-blur"
                    : "border-transparent bg-background/60 backdrop-blur"
            )}
        >
            <Container className="max-w-5xl">
                <div className="flex h-14 items-center justify-between">
                    <Link href="/" className="leading-tight">
                        <span className="font-serif text-sm font-semibold tracking-tight">
                            {personalInfo.name}
                        </span>
                        <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:inline">
                            {personalInfo.roleShort}
                        </span>
                    </Link>

                    <div className="hidden items-center gap-5 md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <a
                            href={personalInfo.cv}
                            download
                            className="text-[13px] font-medium text-primary hover:underline"
                        >
                            CV
                        </a>
                    </div>

                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </Container>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-border bg-background md:hidden"
                    >
                        <Container className="space-y-1 py-3">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <a
                                href={personalInfo.cv}
                                download
                                className="block rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-muted"
                                onClick={() => setIsOpen(false)}
                            >
                                Download CV
                            </a>
                        </Container>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
