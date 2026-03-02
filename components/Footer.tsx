import Link from "next/link";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-background text-secondary border-t border-primary/20 pt-20 pb-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-y-12 gap-x-8 mb-16">

                    <div className="col-span-2 md:col-span-4 lg:col-span-5">
                        <Link href="/" className="inline-flex items-center gap-2 mb-6">
                            <div className="h-8 w-8 bg-primary rounded-none flex items-center justify-center">
                                <span className="text-background font-bold text-lg leading-none">L</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-primary">LaunchSite</span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-secondary/70">
                            High-performing websites for modern brands. We engineer digital experiences designed for conversion.
                        </p>
                        <div className="mt-8 flex gap-4">
                            {/* Minimal social icons (sharp) */}
                            {["TW", "IN", "GH"].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary hover:bg-primary hover:text-background transition-colors">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-1 lg:col-span-2">
                        <h3 className="font-bold text-primary tracking-wider uppercase text-sm mb-6">Services</h3>
                        <ul className="space-y-4 text-sm font-medium text-secondary/80">
                            <li><Link href="#" className="hover:text-accent transition-colors">Custom Web Design</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">SEO Optimization</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Performance Tuning</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Analytics Setup</Link></li>
                        </ul>
                    </div>

                    <div className="col-span-1 lg:col-span-2">
                        <h3 className="font-bold text-primary tracking-wider uppercase text-sm mb-6">Company</h3>
                        <ul className="space-y-4 text-sm font-medium text-secondary/80">
                            <li><Link href="#" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Case Studies</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Testimonials</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-span-2 md:col-span-4 lg:col-span-3">
                        <h3 className="font-bold text-primary tracking-wider uppercase text-sm mb-6">Stay Updated</h3>
                        <p className="text-sm text-secondary/70 mb-4">Latest insights on web design and conversion rates.</p>
                        <form className="flex border-b-2 border-primary/20 focus-within:border-accent transition-colors">
                            <input
                                type="email"
                                placeholder="YOUR_EMAIL@DOMAIN.COM"
                                className="w-full bg-transparent border-none outline-none py-2 text-primary font-mono text-sm placeholder:text-primary/30"
                            />
                            <button type="submit" className="text-primary font-bold hover:text-accent uppercase text-sm">
                                Join
                            </button>
                        </form>
                    </div>

                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-secondary/60">
                    <p>&copy; {currentYear} LaunchSite. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary">Terms of Service</Link>
                        <Link href="#" className="hover:text-primary">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
