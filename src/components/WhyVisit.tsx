export function WhyVisit() {
    const reasons = [
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="6" x2="6" y1="2" y2="4" /><line x1="10" x2="10" y1="2" y2="4" /><line x1="14" x2="14" y1="2" y2="4" />
                </svg>
            ),
            title: "Expert Baristas",
            description: "Deepak & Deepmaan craft every cup with precision, using the finest Arabica beans.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12c1.5 0 3-1 3-2.5S13.5 7 12 7s-3 1-3 2.5 1.5 2.5 3 2.5Z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12v3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Cats & Books",
            description: "Meet Catticinno and her kittens while you lose yourself in our curated book collection.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M20.42 4.58a5 5 0 0 0-7.07 0l-.35.36-.36-.36a5 5 0 0 0-7.07 7.07l.35.36L12 18.07l6.07-6.06.35-.36a5 5 0 0 0 0-7.07z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Hot Chocolate Hub",
            description: "Famous for the best caramel and mocha hot chocolate in Shillong. A winter essential.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
            title: "Hidden Gem",
            description: "A cozy, quiet haven in Dhankheti, perfect for deep work or meaningful conversations.",
        },
    ];

    return (
        <section className="section-padding bg-cream">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Why Visit
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3">
                        More Than a{" "}
                        <span className="italic font-normal text-bark">Café.</span>
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {reasons.map((r) => (
                        <div
                            key={r.title}
                            className="bg-warm-white rounded-2xl border border-latte/40 p-6 md:p-7 hover:shadow-lg hover:border-gold/30 transition-all duration-400 group"
                        >
                            <div className="text-bark group-hover:text-gold transition-colors duration-300 mb-4">
                                {r.icon}
                            </div>
                            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-coffee mb-2">
                                {r.title}
                            </h3>
                            <p className="text-coffee-light/70 text-sm leading-relaxed">
                                {r.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
