"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MoveRight, Code2, ShieldAlert, Cpu } from "lucide-react";

export function Features() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

    const features = [
        {
            id: "01",
            icon: <Cpu className="w-6 h-6" />,
            title: "Performance Optimization",
            desc: "Stop losing conversions to slow load times. We engineer lightning-fast experiences that rank higher and retain visitors.",
        },
        {
            id: "02",
            icon: <ShieldAlert className="w-6 h-6" />,
            title: "Conversion-Focused Design",
            desc: "A pretty website isn't enough. We design every element with buyer psychology in mind to maximize your ROI.",
        },
        {
            id: "03",
            icon: <Code2 className="w-6 h-6" />,
            title: "End-to-End Execution",
            desc: "No tech team needed. From initial concept to deployment and ongoing maintenance, we handle the entire stack.",
        }
    ];

    return (
        <section ref={containerRef} id="solutions" className="py-24 sm:py-32 bg-primary text-background overflow-hidden relative">
            {/* Background abstract sharp element */}
            <motion.div style={{ y: y1 }} className="absolute -left-1/4 top-1/4 w-[120%] h-px bg-white/5 -rotate-12" />
            <motion.div style={{ y: y2 }} className="absolute right-0 bottom-1/4 w-1/2 h-px bg-white/10 rotate-45 transform origin-right" />

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">

                <div className="max-w-3xl mb-24">
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter mb-6 text-balance">
                        Built for businesses that need to scale
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl font-light">
                        We reject template-driven approaches. Our solutions are custom-engineered to make you stand out and convert traffic into revenue.
                    </p>
                </div>

                {/* Avoiding typical Bento Grid. Using a linear layered narrative. */}
                <div className="mt-16 flex flex-col gap-12 sm:gap-20">
                    {features.map((feature, i) => (
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                            viewport={{ once: true, margin: "-100px" }}
                            key={feature.id}
                            className="flex flex-col md:flex-row gap-6 md:gap-12 group"
                        >
                            {/* Giant number indicator - Typographic focus */}
                            <div className="text-7xl sm:text-9xl font-black text-white/5 select-none leading-none -mt-4 transition-colors group-hover:text-accent duration-500">
                                {feature.id}
                            </div>

                            <div className="flex-1 max-w-xl z-10 pt-4 md:pt-8 bg-primary">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 border border-white/20 text-accent">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                                </div>
                                <p className="text-white/60 text-lg leading-relaxed mb-6">
                                    {feature.desc}
                                </p>
                                <button className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase hover:text-accent transition-colors">
                                    Explore Spec <MoveRight className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Decorative data lines on hover */}
                            <div className="hidden md:block flex-1 relative border-l border-white/10 ml-12">
                                <div className="absolute top-1/2 -left-[1px] w-full h-[1px] bg-accent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-in-out" />
                            </div>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
