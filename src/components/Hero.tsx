"use client";

import Image from "next/image";

export function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <Image
                src="/click-hero.png"
                alt="Click Cafe Shillong interior"
                fill
                className="object-cover"
                priority
                quality={85}
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
                {/* Overline */}
                <p className="animate-fade-up text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-semibold mb-6 flex items-center justify-center gap-3">
                    <span className="w-8 h-px bg-gold/50" />
                    Specialty Coffee · Shillong
                    <span className="w-8 h-px bg-gold/50" />
                </p>

                {/* Main Title */}
                <h1 className="animate-fade-up animate-fade-up-delay-1 font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tight">
                    CLICK
                    <br />
                    <span className="italic font-normal text-gold">CAFE</span>
                </h1>

                {/* Tagline */}
                <p className="animate-fade-up animate-fade-up-delay-2 mt-6 md:mt-8 text-white/90 text-base md:text-lg lg:text-xl font-light max-w-lg mx-auto leading-relaxed">
                    Where specialty coffee meets cozy vibes. Experience Shillong&apos;s hidden gem for artisanal brews and heart-warming snacks.
                </p>

                {/* CTA Buttons */}
                <div className="animate-fade-up animate-fade-up-delay-3 mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#menu"
                        className="pulse-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gold text-espresso text-base font-bold hover:bg-gold-dark transition-all duration-300 shadow-xl"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" /></svg>
                        Explore Menu
                    </a>
                    <a
                        href="https://maps.google.com/?q=Click+Cafe+Dhankheti+Shillong"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border-2 border-white/30 text-white text-base font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" /></svg>
                        Locate Us
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-up animate-fade-up-delay-4">
                <div className="flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M19 14l-7 7m0 0l-7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
