"use client";

import { motion } from "framer-motion";
import { MessageSquare, Palette, Code2, Rocket } from "lucide-react";

const steps = [
    {
        icon: MessageSquare,
        step: "01",
        title: "Share Your Vision",
        description:
            "Tell us about your brand's mission and outreach goals. We'll understand exactly what you need to expand your audience.",
    },
    {
        icon: Palette,
        step: "02",
        title: "Design for Engagement",
        description:
            "Our designers create a stunning, accessible mockup tailored to connect with your community and drive interaction.",
    },
    {
        icon: Code2,
        step: "03",
        title: "Build for Impact",
        description:
            "Our engineers bring the design to life with clean, fast, and highly-optimized Next.js code for maximum reach.",
    },
    {
        icon: Rocket,
        step: "04",
        title: "Launch & Connect",
        description:
            "We deploy your site edge-first, optimize for SEO, and set up the foundation for continuous social growth.",
    },
];

export function Process() {
    return (
        <section className="py-24 sm:py-32 bg-background relative border-t border-primary/10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="max-w-3xl mb-16">
                    <span className="inline-block rounded-full border border-primary/20 px-4 py-1.5 font-sans text-xs uppercase tracking-widest text-primary mb-6 bg-primary/5">
                        Our Process
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-black text-primary tracking-tighter mb-6">
                        From Concept to Connection
                    </h2>
                    <p className="text-xl text-secondary max-w-2xl">
                        A streamlined approach designed to amplify your voice. We handle the technical friction so you can focus on building your community.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.step}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group relative rounded-2xl border border-primary/10 p-8 hover:bg-primary/5 hover:border-primary/20 transition-colors duration-500 overflow-hidden"
                        >
                            {/* Accent line on hover */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-out" />

                            <div className="flex justify-between items-start mb-8">
                                <div className="p-3 bg-primary text-white">
                                    <step.icon className="w-6 h-6" />
                                </div>
                                <span className="font-mono text-2xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                                    {step.step}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                            <p className="text-secondary/80 leading-relaxed text-sm">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
