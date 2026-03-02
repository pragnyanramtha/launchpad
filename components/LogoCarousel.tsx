"use client";

import { motion } from "framer-motion";

const logos = [
    { name: "Acme Corp", font: "font-serif text-2xl font-bold" },
    { name: "GLOBAL", font: "font-mono tracking-widest text-xl font-light" },
    { name: "Apex Ltd.", font: "font-sans italic text-2xl" },
    { name: "SYS:TEM", font: "font-mono font-black text-xl" },
    { name: "Omega", font: "font-serif font-black tracking-tighter text-3xl" },
    { name: "Nexus", font: "font-sans font-medium uppercase tracking-[0.2em] text-lg" },
    // Duplicate for seamless loop
    { name: "Acme Corp", font: "font-serif text-2xl font-bold" },
    { name: "GLOBAL", font: "font-mono tracking-widest text-xl font-light" },
    { name: "Apex Ltd.", font: "font-sans italic text-2xl" },
];

export function LogoCarousel() {
    return (
        <section className="border-y border-primary/10 py-12 bg-background overflow-hidden relative">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-8">
                <p className="text-center text-sm font-semibold text-secondary uppercase tracking-widest">
                    Integrated directly into global architectures
                </p>
            </div>

            {/* Decorative side fades */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <motion.div
                className="flex gap-20 items-center whitespace-nowrap"
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 30, // Smooth slow infinite scroll
                }}
            >
                <div className="flex gap-24 items-center">
                    {logos.map((logo, index) => (
                        <span
                            key={`${logo.name}-${index}`}
                            className={`${logo.font} text-secondary hover:text-primary transition-colors duration-300 opacity-60 hover:opacity-100 cursor-default select-none`}
                        >
                            {logo.name}
                        </span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
