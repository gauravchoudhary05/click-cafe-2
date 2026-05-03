export function Footer() {
    return (
        <footer className="bg-smoke text-cream/60">
            <div className="max-w-6xl mx-auto px-5 py-10 md:py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-cream mb-3">
                            Click Cafe
                        </h3>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Specialty Coffee · Shillong&apos;s hidden gem for artisanal brews, award-winning hot chocolate, and the coziest vibes in town.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-cream text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
                        <nav className="flex flex-col gap-2.5">
                            <a href="#menu" className="text-sm hover:text-gold transition-colors">Our Menu</a>
                            <a href="#reviews" className="text-sm hover:text-gold transition-colors">Testimonials</a>
                            <a href="#location" className="text-sm hover:text-gold transition-colors">Find Us</a>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-cream text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
                        <div className="flex flex-col gap-2.5 text-sm">
                            <p>Dhankheti st Peter&apos;s building,<br />1st floor, Shillong 793003</p>
                            <a href="https://instagram.com" target="_blank" className="hover:text-gold transition-colors">@clickcafeshillong</a>
                            <p>Mon – Sat · 10:30 AM – 8:00 PM</p>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/30">
                    <p>© {new Date().getFullYear()} Click Cafe Shillong. All rights reserved.</p>
                    <p>Dine-in · Takeaway · Delivery</p>
                </div>
            </div>
        </footer>
    );
}
