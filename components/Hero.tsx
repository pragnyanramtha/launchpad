"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
    };

    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-background">
            {/* Decorative background grid - sharp/architectural feel */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(to right, #1C1917 1px, transparent 1px), linear-gradient(to bottom, #1C1917 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
                {/* Anti-cliche: Extreme Asymmetry layout (left heavy, right empty/structural) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                    <motion.div
                        className="lg:col-span-8 lg:pr-12"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-primary/20 bg-primary/5 rounded-full text-sm font-medium">
                            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                            <span>Driving Real Social Impact</span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-primary mb-6 leading-[1.05] text-balance"
                        >
                            Designing websites for more <span className="text-accent">social outreach</span>.
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg sm:text-xl text-secondary max-w-2xl mb-10 leading-relaxed"
                        >
                            We build elegant, high-performing digital experiences that help companies connect with wider audiences and expand their social impact. Stop blending in.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                            <button className="group relative overflow-hidden flex items-center justify-center gap-2 bg-primary text-white rounded-full px-8 py-4 font-semibold hover:bg-accent hover:shadow-lg transition duration-500 ease-out">
                                <span className="relative z-10">Amplify Your Reach</span>
                                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                                <div className="absolute inset-0 z-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            </button>
                            <button className="flex items-center justify-center px-8 py-4 font-semibold rounded-full border-2 border-primary text-primary hover:bg-primary/5 transition-colors duration-300">
                                View Our Impact
                            </button>
                        </motion.div>

                        <motion.div variants={itemVariants} className="mt-12 flex items-center gap-4 text-sm font-medium text-secondary border-t border-primary/10 pt-6 max-w-lg">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="relative w-8 h-8 rounded-none border-2 border-background bg-secondary/20 flex items-center justify-center overflow-hidden">
                                        <Image src={`https://i.pravatar.cc/100?img=${i + 40}`} alt="" fill unoptimized className="object-cover grayscale" />
                                    </div>
                                ))}
                            </div>
                            <p>Trusted by 150+ growing businesses</p>
                        </motion.div>
                    </motion.div>

                    {/* Right structural accent - avoiding standard image/dashboard illustration */}
                    <motion.div
                        className="hidden lg:flex lg:col-span-4 justify-end"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    >
                        <div className="relative w-full aspect-[3/4] max-w-sm">
                            <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4" />
                            <div className="absolute inset-0 bg-primary flex items-center justify-center p-8 overflow-hidden transform hover:-translate-y-2 transition-transform duration-500">
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                {/* Abstract geometric composition instead of literal UI */}
                                <div className="relative w-full h-full flex flex-col justify-between">
                                    <div className="w-12 h-12 border-2 border-accent" />
                                    <div className="w-full h-1/2 border-l-2 border-t-2 border-white/30 self-end mt-auto" />
                                    <h3 className="text-white mt-8 text-xl font-medium font-mono uppercase tracking-widest absolute bottom-0">System<br />Ready</h3>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
