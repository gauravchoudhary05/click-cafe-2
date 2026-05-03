"use client";

import { useState } from "react";

/* ─── Types ─── */
interface MenuItem {
    name: string;
    price: string;
    tag?: string;
}

interface MenuCategory {
    id: string;
    label: string;
    icon: string;
    items: MenuItem[];
}

/* ─── Full Real Menu Data from blue-ribbon.txt ─── */
const menuData: MenuCategory[] = [
    {
        id: "coffee",
        label: "Coffee & Tea",
        icon: "☕",
        items: [
            { name: "Flat White", price: "₹160", tag: "Popular" },
            { name: "Cortado", price: "₹140" },
            { name: "Americano", price: "₹120" },
            { name: "Iced Latte", price: "₹180" },
            { name: "Cold Brew", price: "₹170" },
            { name: "Irish Coffee", price: "₹210" },
            { name: "Masala Tea", price: "₹80" },
            { name: "Green Tea", price: "₹70" },
            { name: "Lemon Red Tea", price: "₹70" },
        ],
    },
    {
        id: "chocolate",
        label: "Hot Chocolate & Waffles",
        icon: "🧇",
        items: [
            { name: "Classic Hot Chocolate", price: "₹160", tag: "Must Try" },
            { name: "Caramel Hot Chocolate", price: "₹180" },
            { name: "Mocha Hot Chocolate", price: "₹180" },
            { name: "Irish Hot Chocolate", price: "₹190" },
            { name: "Ice Cream Waffle", price: "₹220", tag: "Best Seller" },
            { name: "Chocolate French Toast", price: "₹180" },
        ],
    },
    {
        id: "sandwiches",
        label: "Sandwiches & Savories",
        icon: "🥪",
        items: [
            { name: "Japanese Egg Sandwich", price: "₹190", tag: "Signature" },
            { name: "Honey Grilled Sandwich", price: "₹210", tag: "Popular" },
            { name: "Cheesy Herb Sandwich", price: "₹180" },
            { name: "Chicken Sandwich", price: "₹200" },
            { name: "Grilled Cheese", price: "₹170" },
            { name: "Potato Wedges", price: "₹140" },
            { name: "French Fries with Cheese", price: "₹170" },
        ],
    },
    {
        id: "burgers",
        label: "Burgers & Sides",
        icon: "🍔",
        items: [
            { name: "Veg Burger", price: "₹180", tag: "Popular" },
            { name: "Chicken Burger", price: "₹220" },
            { name: "Chicken Satay", price: "₹240" },
            { name: "Orange Smoothie", price: "₹180" },
            { name: "Chocolate Milkshake", price: "₹170" },
        ],
    },
];

/* ─── Menu Item Row ─── */
function MenuItemRow({ item }: { item: MenuItem }) {
    return (
        <div className="flex items-baseline justify-between py-3 group">
            <div className="flex items-center gap-2 min-w-0">
                <span className="text-[15px] md:text-base text-espresso font-medium truncate">
                    {item.name}
                </span>
                {item.tag && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-gold/15 text-bark border border-gold/20">
                        {item.tag}
                    </span>
                )}
            </div>
            <div className="flex-1 border-b border-dotted border-latte mx-3 relative top-[-3px]" />
            <span className="font-[family-name:var(--font-display)] text-[15px] md:text-base font-semibold text-coffee shrink-0">
                {item.price}
            </span>
        </div>
    );
}

/* ─── Main Menu Component ─── */
export function Menu() {
    const [activeTab, setActiveTab] = useState("coffee");
    const activeCategory = menuData.find((c) => c.id === activeTab)!;

    return (
        <section id="menu" className="section-padding bg-warm-white">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bark tracking-[0.25em] uppercase text-xs font-semibold">
                        Our Menu
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-coffee mt-3 leading-tight">
                        Freshly Made,{" "}
                        <span className="italic font-normal text-bark">Daily.</span>
                    </h2>
                    <p className="text-coffee-light/70 mt-4 text-base max-w-md mx-auto leading-relaxed">
                        From artisanal bakes to hearty meals — something for every craving.
                    </p>
                </div>

                {/* Tab Navigation — horizontal scroll on mobile */}
                <div className="mb-8 relative">
                    <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar px-1">
                        {menuData.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                    activeTab === cat.id
                                        ? "bg-coffee text-cream border-coffee shadow-md"
                                        : "bg-cream border-latte/60 text-coffee-light hover:border-bark/40 hover:text-coffee"
                                }`}
                            >
                                <span className="text-base">{cat.icon}</span>
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Menu Items */}
                <div className="bg-cream rounded-2xl border border-latte/40 p-5 md:p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-latte/40">
                        <span className="text-2xl">{activeCategory.icon}</span>
                        <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-coffee">
                            {activeCategory.label}
                        </h3>
                        <span className="ml-auto text-bark/50 text-sm font-medium">
                            {activeCategory.items.length} items
                        </span>
                    </div>

                    <div className="divide-y divide-latte/30">
                        {activeCategory.items.map((item) => (
                            <MenuItemRow key={item.name} item={item} />
                        ))}
                    </div>
                </div>

                {/* Add-on note */}
                <p className="text-center text-bark/50 text-xs mt-6">
                    Add-ons available · Prices inclusive of taxes · Menu items subject to availability
                </p>
            </div>
        </section>
    );
}