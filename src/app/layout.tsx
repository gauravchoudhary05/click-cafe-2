import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
    weight: ["400", "500", "600", "700", "800"],
    style: ["normal", "italic"],
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Click Cafe Shillong — Specialty Coffee & Cozy Vibes",
    description:
        "Shillong's premier specialty coffee destination. Expert baristas, delicious waffles, Japanese egg sandwiches, and cozy vibes in the heart of Dhankheti. Open Mon-Sat 10:30 AM – 8:00 PM.",
    keywords: [
        "Click Cafe Shillong",
        "specialty coffee Shillong",
        "best coffee in Shillong",
        "Dhankheti cafe",
        "Japanese egg sandwich Shillong",
        "hot chocolate Shillong",
        "Deepak Barista Shillong",
        "cozy cafe Shillong",
    ],
    openGraph: {
        title: "Click Cafe Shillong — Specialty Coffee & Cozy Vibes",
        description:
            "Expertly brewed coffee, award-winning hot chocolate, and the coziest atmosphere in Dhankheti, Shillong.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    );
}
