# FlowCart — Modern E-Commerce Landing Page

A premium, fully responsive e-commerce landing page for **FlowCart**, a fictional modern lifestyle brand. Built with Next.js, TypeScript, and a focus on smooth animations, excellent UX, and production-ready code architecture.

> **Live Demo:** [View on Vercel](#) _(https://flowcart-yatri.vercel.app/)_

---

## Table of Contents

- [Setup](#setup)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [GSAP Animations](#gsap-animations)
- [TanStack Query](#tanstack-query)
- [State Management](#state-management)
- [Design Decisions](#design-decisions)
- [Bonus: Admin Dashboard](#bonus-admin-dashboard)
- [Requirements Checklist](#requirements-checklist)
- [Responsive Breakpoints](#responsive-breakpoints)
- [Future Improvements](#future-improvements)
- [Acknowledgements](#acknowledgements)

---

## Setup

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/diwasbirat/flowcart.git
cd flowcart

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Tech Stack

| Technology       | Purpose                             |
| ---------------- | ----------------------------------- |
| Next.js 16       | React framework with App Router     |
| TypeScript       | Type safety and improved DX         |
| GSAP 3.15        | Professional-grade animations       |
| TanStack Query 5 | Async data fetching and caching     |
| Zustand 5        | Lightweight global state management |
| Tailwind CSS 4   | Utility-first styling               |
| Swiper 12        | Touch-friendly carousel             |
| Lucide React     | Icon set                            |

---

## Project Structure

```
src/
├── app/
│   ├── dashboard/                  # Dashboard
│   │   ├── (components)/
│   │   │   ├── ProductTable.tsx
│   │   │   └── RecentOrder.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── page.tsx
│   ├── providers/
│   │   └── ReactQueryProvider.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx                  # Navigation with mobile menu
│   ├── Hero.tsx                    # Hero with GSAP word stagger
│   ├── Categories.tsx              # Category grid with TanStack Query
│   ├── Products.tsx                # Featured products with animations
│   ├── PromotionalBanner.tsx
│   ├── Testimonials.tsx            # Swiper carousel
│   ├── FAQ.tsx                     # Accordion with GSAP
│   ├── Footer.tsx                  # Newsletter signup
│   ├── CartDrawer.tsx              # Slide-out cart
│   └── QuickViewModal.tsx          # Product preview modal
├── data/
│   └── mockData.ts                 # Mock products, categories, etc.
├── services/
│   └── api.ts                      # API service layer with simulated latency
├── store/
│   └── useStore.ts                 # Zustand store
└── types/
    └── index.ts                    # TypeScript definitions
```

---

## GSAP Animations

GSAP is used throughout for smooth, performant animations tied to page load and scroll position.

### Animation Map

| Component          | File                    | Animation                                                     | Trigger                 |
| ------------------ | ----------------------- | ------------------------------------------------------------- | ----------------------- |
| Hero               | `Hero.tsx`              | Word-by-word stagger (0.15s) + image scale-in + floating loop | Page load               |
| Products           | `Products.tsx`          | Stagger reveal (`y: 40 → 0`, 0.1s stagger)                    | ScrollTrigger @ 80%     |
| Categories         | `Categories.tsx`        | Stagger fade-up (`y: 30 → 0`, 0.12s stagger)                  | ScrollTrigger @ 85%     |
| Testimonials       | `Testimonials.tsx`      | Heading reveal + card stagger (0.15s stagger)                 | ScrollTrigger @ 85%/75% |
| FAQ                | `FAQ.tsx`               | Item stagger reveal (`y: 15 → 0`, 0.1s stagger)               | ScrollTrigger @ 80%     |
| Promotional Banner | `PromotionalBanner.tsx` | Scale + fade reveal (`scale: 0.97 → 1`)                       | ScrollTrigger @ 85%     |
| Quick View Modal   | `QuickViewModal.tsx`    | Scale + y + fade with back easing                             | Modal open/close        |

### Code Examples

```typescript
// Hero — word stagger on load
gsap.fromTo(
  titleWordsRef.current,
  { y: 60, opacity: 0 },
  { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
);

// Products — scroll-triggered card reveal
gsap.fromTo(
  ".product-card",
  { opacity: 0, y: 40 },
  {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.1,
    scrollTrigger: { trigger: containerRef, start: "top 80%" },
  },
);

// Hero image — continuous floating loop
gsap.to(imageFrameRef, { y: -10, repeat: -1, yoyo: true, duration: 4 });
```

All animations use `gsap.context()` for proper cleanup on unmount:

```typescript
useEffect(() => {
  const ctx = gsap.context(() => {
    // animation setup
  }, containerRef);
  return () => ctx.revert();
}, [data]);
```

---

## TanStack Query

TanStack Query handles all async data fetching with built-in caching, loading skeletons, and error recovery.

### Query Overview

| Section      | Query Key          | Data Source                    | Features               |
| ------------ | ------------------ | ------------------------------ | ---------------------- |
| Products     | `['products']`     | `apiService.getProducts()`     | Skeletons, error retry |
| Categories   | `['categories']`   | `apiService.getCategories()`   | Skeletons, error state |
| Testimonials | `['testimonials']` | `apiService.getTestimonials()` | Loading fallback       |
| FAQ          | `['faqs']`         | `apiService.getFAQs()`         | Skeletons, retry logic |

### Usage Pattern

```
const { data: products, isLoading, isError, refetch } = useQuery({
  queryKey: ['products'],
  queryFn: apiService.getProducts,
});

if (isLoading) return <ProductSkeletonGrid />;
if (isError)   return <ErrorState onRetry={refetch} />;
return <ProductGrid products={products} />;
```

The API service layer (`/src/services/api.ts`) simulates 600ms latency for realistic loading states and returns fresh data copies to prevent accidental mutation.

---

## State Management

Zustand manages all global client state — cart, wishlist, and modal visibility — with minimal boilerplate.

### Store Shape (`/src/store/useStore.ts`)

| Slice      | State                                                          | Actions                                                                               |
| ---------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Cart       | `cart: CartItem[]`, `isCartOpen: boolean`                      | `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`, `setCartOpen()` |
| Wishlist   | `wishlist: string[]` (product IDs)                             | `toggleWishlist()`                                                                    |
| Quick View | `selectedProduct: Product \| null`, `isQuickViewOpen: boolean` | `openQuickView()`, `closeQuickView()`                                                 |

### Usage

```typescript
const { addToCart, wishlist, toggleWishlist, openQuickView } = useStore();

// Add to cart
<button onClick={() => addToCart(product, 1)}>Add to Cart</button>

// Toggle wishlist
<button onClick={() => toggleWishlist(product.id)}>
  <Heart fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
</button>
```

---

## Design Decisions

### Scroll-Triggered Animation System

The standout design decision was building a **consistent, reusable scroll animation language** using GSAP ScrollTrigger across every major section.

**Why it works:**

- **Intentional rhythm** — Sections reveal with similar staggered fade-ups, creating a polished feel rather than random effects.
- **Visual hierarchy through subtlety** — Different `y` offsets signal content density: `y:15` for FAQ items, `y:30` for categories, `y:40` for product cards.
- **Performance-first** — `gsap.context()` prevents memory leaks. GSAP's internal optimizations handle slower devices gracefully.
- **Responsive by default** — Animations work across all breakpoints without media query overrides.

The Hero's continuous floating image animation adds a "living" quality to the page without being distracting — intentional motion rather than decoration.

---

## Admin Dashboard

A complete admin interface is available at [`/dashboard`](http://localhost:3000/dashboard).

Features:

- **Stats overview** — KPI cards with trend indicators
- **Sales chart** — Custom SVG line graph comparing current vs. previous period
- **Recent orders** — Table with status, customer info, and amounts
- **Product management** — Editable product table with categories and stock levels
- **Responsive sidebar** — Collapses on tablet and mobile

---

## Requirements Checklist

| Requirement                   | Status  |Notes                                     |
| ----------------------------- | ------- | ---------------------------------------- |
| Hero section                  | ✅     | Headline stagger + image +     CTA        |
| Featured Products             | ✅     | Grid with add-to-cart and wishlist        |
| Quick View Modal              | ✅     | GSAP animations + full product details    |
| Promotional Banner            | ✅     | Summer sale with GSAP reveal              |
| FAQ                           | ✅     | Accordion with GSAP stagger               |
| Footer                        | ✅     | Newsletter signup + social links          |
| Testimonials                  | ✅     | Swiper carousel                           |
| Categories                    | ✅     | Grid with image overlays                  |
| GSAP (min. 2 types)           | ✅     | Entrance, scroll-triggered, floating loop |
| Interactive features (min. 2) | ✅     | Cart drawer, Quick View, Wishlist         |
| TanStack Query                | ✅     | Products, Categories, Testimonials, FAQs  |
| Zustand                       | ✅     | Cart, Wishlist, Modal state               |
| Bonus Dashboard               | ✅     | Full admin panel                          |

---

## Responsive Breakpoints

| Breakpoint | Width          | Layout                        |
| ---------- | -------------- | ----------------------------- |
| Mobile     | < 768px        | Single column, hamburger menu |
| Tablet     | 768px – 1024px | 2–3 columns                   |
| Desktop    | > 1024px       | Full layout                   |

---

## Future Improvements

### Authentication 
- JWT-based auth with refresh tokens and OAuth (Google)


### Cart & Checkout
- Persistent cart synced to backend across devices
- "Save for later" list
- Multi-step checkout (address → shipping → payment)

### Performance

- `next/image` with WebP conversion and responsive `sizes`
- Lazy loading for below-the-fold components
- CDN edge caching for static assets


### Analytics & Admin

- WebSocket-powered real-time sales dashboard
- Inventory CRUD with optimistic UI updates
- Customer profiles and order history
- CSV/PDF report exports
- Email campaign integration

---

## Acknowledgements

- Images — [Unsplash](https://unsplash.com)
- Icons — [Lucide React](https://lucide.dev)
- Animations — [GSAP (GreenSock)](https://gsap.com)
