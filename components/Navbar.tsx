"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }

        if (latest > 10) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${isScrolled ? "bg-background/90 backdrop-blur-md border-b border-primary/10" : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
                <div className="flex lg:flex-1">
                    <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
                        <span className="sr-only">LaunchSite</span>
                        <div className="h-8 w-8 bg-primary rounded-none flex items-center justify-center">
                            <span className="text-white font-bold text-lg leading-none">L</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight text-primary">LaunchSite</span>
                    </Link>
                </div>
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center p-2.5 text-primary cursor-pointer hover:bg-primary/5 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span className="sr-only">Open main menu</span>
                        {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
                    </button>
                </div>
                <div className="hidden lg:flex lg:gap-x-12">
                    {['Solutions', 'Industries', 'Case Studies', 'Company'].map((item) => (
                        <Link key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium leading-6 text-secondary hover:text-primary transition-colors">
                            {item}
                        </Link>
                    ))}
                </div>
                <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-6">
                    <Link href="#login" className="text-sm font-medium leading-6 text-primary hover:text-accent transition-colors">
                        Log in
                    </Link>
                    <Link
                        href="#demo"
                        className="rounded-none bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition duration-300 transform hover:-translate-y-0.5"
                    >
                        Contact Sales
                    </Link>
                </div>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-primary/10 px-6 py-4 shadow-lg flex flex-col gap-4">
                    {['Solutions', 'Industries', 'Case Studies', 'Company'].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="block font-medium text-lg border-b border-primary/5 pb-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item}
                        </Link>
                    ))}
                    <div className="py-2 flex flex-col gap-4">
                        <Link
                            href="#login"
                            className="block font-medium w-full text-center py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Log in
                        </Link>
                        <Link
                            href="#demo"
                            className="block text-center rounded-none bg-primary px-3 py-3 font-semibold text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contact Sales
                        </Link>
                    </div>
                </div>
            )}
        </motion.header>
    );
}
