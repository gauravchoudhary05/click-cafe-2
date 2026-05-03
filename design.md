# Design System: Click Cafe Shillong v1

## 1. Visual Theme & Atmosphere
**Cozy Specialty Coffee & Energetic Hub.** The aesthetic is warm, inviting, and textured — espresso browns contrasted by creamy lattes and vibrant caramel highlights. Inspired by the energy of a "Click" (photography) and the warmth of a community cafe. The vibe is "hidden gem" meets "expert barista craftsmanship." Subtle grain overlays, soft glows, and books/cats as thematic elements.

**Dark mode** uses deep obsidian (#1A1210) and dark espresso (#2D1B0E) with amber accents (#C68E17) for a sophisticated, night-cafe feel.

## 2. Color Palette & Roles

| Token         | Hex         | Role                                          |
|---------------|-------------|-----------------------------------------------|
| `espresso`    | `#2D1B0E`   | Primary hero/section background (Deep Brown)  |
| `coffee`      | `#3C2415`   | Secondary background, body text               |
| `cream`       | `#FBF7F0`   | Page background, light surfaces               |
| `gold`        | `#C68E17`   | Primary accent, CTAs, stars (Caramel Gold)    |
| `bark`        | `#8B5E3C`   | Secondary text, section labels                |
| `latte`       | `#D4C5B0`   | Borders, secondary surfaces                   |
| `smoke`       | `#1A1210`   | Footer — deepest background                   |
| `parchment`   | `#F5EDE0`   | Cards, tab backgrounds                        |
| `amber`       | `#FFBF00`   | High-energy highlights, badges                |

## 3. Typography Rules
- **Display / Headings**: `Playfair Display` — elegant, classic serif for a premium feel. Bold for `h1`/`h2`.
- **Body / UI**: `Inter` — modern, clean sans-serif for high readability.
- **Overlines**: Inter, weight 600, tracking `0.25em`, uppercase, 12px, bark or gold.
- **Prices**: Playfair Display, semibold, coffee color with ₹ prefix.

## 4. Component Stylings
- **Buttons/CTAs**: Pill-shaped (`rounded-full`), gold background, espresso text, `pulse-gold` animation.
- **Cards**: Softly rounded (`rounded-2xl`), subtle borders (`border-latte/40`), light cream background.
- **Menu Tabs**: Pill-shaped, horizontal scrollable. Active = espresso bg + cream text. Inactive = cream bg + latte border.
- **Menu Item Cards**: Minimalist rows with dotted dividers, highlighting "Popular" or "Must Try" tags.
- **Micro-interactions**: Subtle hover scales on cards, smooth transitions for tabs, and gentle fade-up animations for sections.

## 5. Layout Principles
- **Generous whitespace**: sections `py-14 md:py-24 md:px-8`.
- **Max width container**: `max-w-4xl mx-auto px-5`.
- **Content focus**: Center-aligned headlines with concise, evocative descriptions.

## 6. Animations
- **Fade Up**: Standard entry animation for all sections.
- **Gentle Pulse**: For primary "View Menu" buttons.
- **Smooth Scroll**: Native browser behavior for navigation.

## 7. Menu Structure (4 Main Categories)
1. **Coffee & Tea** — Specialty brews (Flat White, Cortado, Cold Brew, Irish Coffee, Masala Tea).
2. **Waffles & Desserts** — Signature Waffles, Hot Chocolates (Irish, Caramel, Mocha).
3. **Sandwiches & Bites** — Japanese Egg Sandwich, Honey Grilled Sandwich, Cheesy Herb Sandwich.
4. **Burgers & Fries** — Veg Burger, Potato Wedges, French Fries.

## 8. Cafe Details
- **Name**: CLICK CAFE SHILLONG
- **Rating**: 4.6 (247 Reviews)
- **Price Range**: ₹200–400
- **Location**: Dhankheti st Peter's building 1st floor, Shillong, Meghalaya 793003
- **Hours**: 10:30 AM - 8:00 PM (Closed Sundays)
- **USP**: Expert Baristas (Deepak/Deepmaan), Cozy vibes with cats (Catticinno), Book collection, Specialty Arabica coffee.
- **Services**: Dine-in, Takeaway, Delivery.

## 9. Design System Notes for Stitch Generation
Use a warm, coffee-centric palette: Espresso (#2D1B0E) for depth, Cream (#FBF7F0) for clarity, and Caramel Gold (#C68E17) for highlights. Typography should feel both classic (Playfair Display) and modern (Inter). Layouts are clean and centered, emphasizing the cozy and "hidden gem" nature of the cafe. Highlighting the specialty coffee and unique menu items like the Japanese Egg Sandwich is key.

