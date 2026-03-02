"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CTA() {
    return (
        <section className="relative overflow-hidden bg-accent py-32 px-6 lg:px-8 border-y-4 border-primary">
            {/* Brutalist geometric disruption */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-black/5 -translate-y-1/2 translate-x-1/2 rotate-45 transform pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] border-4 border-black/10 -translate-x-1/4 translate-y-1/4 transform pointer-events-none" />
            </div>

            <div className="mx-auto max-w-7xl relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true }}
                    className="max-w-4xl"
                >
                    <span className="inline-block rounded-full bg-white/10 px-6 py-2 font-sans text-sm tracking-wider text-primary font-medium mb-10 border border-primary/20">
                        Expand Your Horizons
                    </span>
                    <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-primary tracking-tight mb-8 leading-[1.1]">
                        READY TO BOOST YOUR<br />SOCIAL OUTREACH?
                    </h2>
                    <p className="text-xl sm:text-2xl text-primary/80 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                        Stop blending in with a dated website. Let us design an engaging digital experience that connects your brand with a wider audience.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <button className="group relative text-white px-10 py-5 rounded-full font-semibold text-lg overflow-hidden transition duration-500 ease-out hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1">
                            <div className="absolute inset-0 bg-primary z-0" />
                            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                            <span className="relative z-10 flex items-center justify-center gap-3">
                                Amplify Your Reach
                                <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 ease-out" />
                            </span>
                        </button>
                        <p className="text-sm font-medium text-primary/70">
                            * Quick turnaround. High impact.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
