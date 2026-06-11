import {
  Product,
  Category,
  Testimonial,
  FAQ,
  SalesDataPoint,
  RecentOrder,
  AdminStats,
} from "../types";

export const mockCategories: Category[] = [
  {
    id: "cat_1",
    name: "Furniture",
    slug: "furniture",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=400",
    count: 14,
  },
  {
    id: "cat_2",
    name: "Decor",
    slug: "decor",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=400",
    count: 28,
  },
  {
    id: "cat_3",
    name: "Wellness",
    slug: "wellness",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400",
    count: 19,
  },
  {
    id: "cat_4",
    name: "Tech",
    slug: "tech",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
    count: 12,
  },
  {
    id: "cat_5",
    name: "Fashion",
    slug: "fashion",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=400",
    count: 31,
  },
  {
    id: "cat_6",
    name: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=400",
    count: 22,
  },
];

export const mockProducts: Product[] = [
  {
    id: "p_1",
    name: "Minimalist Oak Chair",
    description:
      "Sculptural wood chair carved from sustainable European white oak. Merges organic form with reliable ergonomics to elevate your study or dining setup.",
    category: "Furniture",
    price: 420.0,
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    reviewsCount: 34,
    features: [
      "Sourced from certified FSC sustainable forests",
      "Ergonomic seating contour with hand-finished bevels",
      "Natural food-safe oil coating emphasizes wood grain",
    ],
    specs: {
      Material: "Solid European White Oak",
      Dimensions: "W: 48cm × D: 52cm × H: 79cm",
      "Weight Capacity": "135 kg",
      Origin: "Handcrafted in Denmark",
    },
    stock: 24,
  },
  {
    id: "p_2",
    name: "Linen Throw Pillow",
    description:
      "Woven from 100% Belgian flax with a soft, lived-in feel. It features standard double-stitch borders and a hidden side brass zip closure.",
    category: "Decor",
    price: 85.0,
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    reviewsCount: 41,
    features: [
      "Made from 100% natural Belgian flax",
      "Double-stitched structural border reinforcement",
      "Includes cruelty-free heavy organic down insert",
    ],
    specs: {
      Fabric: "100% Stonewashed Linen",
      Dimensions: "50cm × 50cm",
      Closure: "YKK Concealed Brass Zipper",
      Care: "Machine washable at low speed",
    },
    stock: 65,
  },
  {
    id: "p_3",
    name: "Matte Ceramic Vase",
    description:
      "An elegant, tall cylinder earthenware vase styled with a subtle coarse texture. Ideal as a standalone sculpture or a vessel for dry flora arrangements.",
    category: "Decor",
    price: 120.0,
    image:
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 19,
    features: [
      "Hand-turned organic natural clay construct",
      "Premium non-reflective sandstone matte glazing",
      "Weighted thermal stability base guards surfaces",
    ],
    specs: {
      Material: "Rough Speckled Earthenware",
      Height: "32cm",
      Diameter: "12cm base diameter",
      Finish: "Sandstone Matte Glaze",
    },
    stock: 18,
  },
  {
    id: "p_4",
    name: "Leather Tech Folder",
    description:
      "Organize your tablet, notepad, slate pens, and battery wires in a single zippered compartment. Stitched manually with fine French waxed thread.",
    category: "Accessories",
    price: 195.0,
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 37,
    features: [
      "Italian vegetable-tanned top-grain raw leather",
      "Nylon heavy duty inner liner grids prevent scratches",
      "Smooth running custom brass zippers throughout",
    ],
    specs: {
      "Storage Sizing": 'Accommodates items up to iPad Pro 12.9"',
      Dimensions: "34cm × 25cm × 2.5cm",
      "Color Palette": "Whiskey Tan / Brass elements",
      Protection: "Moisture-resistant oil treatment coat",
    },
    stock: 31,
  },
];

export const mockTestimonials: Testimonial[] = [
  {
    id: "t_1",
    name: "Diwas poudel",
    role: "Developer",
    rating: 5,
    avatar: "DP",
    review:
      'Great products, fast delivery, and excellent customer service. Highly recommended!',
  },
  {
    id: "t_2",
    name: "Ram poudel",
    role: "Developer",
    rating: 5,
    avatar: "RP",
    review:
      'Great products, fast delivery, and excellent customer service. Highly recommended!',
  },
  {
    id: "t_3",
    name: "shyam poudel",
    role: "Developer",
    rating: 5,
    avatar: "SP",
    review:
      'Great products, fast delivery, and excellent customer service. Highly recommended!',
  },
  {
    id: "t_4",
    name: "Hari poudel",
    role: "Developer",
    rating: 5,
    avatar: "HP",
    review:
      'Great products, fast delivery, and excellent customer service. Highly recommended!',
  },
];

export const mockFAQs: FAQ[] = [
  {
    id: "1",
    question: "What materials are your products made from?",
    answer:
      "Our products are made from carefully selected, high-quality materials to ensure durability, performance, and customer satisfaction. Material details are provided on each product page.",
  },
  {
    id: "2",
    question: "How long does shipping take?",
    answer:
      "Shipping times vary depending on your location and the selected delivery method. Most orders are processed within 1–2 business days and delivered within 3–7 business days.",
  },
  {
    id: "3",
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of delivery for unused items in their original condition. Once the returned item is inspected, a refund or replacement will be processed according to our return policy.",
  },
];

// Admin Dashboard
export const statsData: AdminStats[] = [
  {
    title: "Total Revenue",
    value: "Rs.124,000",
    change: "+12%",
    trend: "up",
  },
  {
    title: "Orders",
    value: 1240,
    change: "+5.2%",
    trend: "up",
  },
  {
    title: "Customers",
    value: 850,
    change: "+8.1%",
    trend: "up",
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-0.4%",
    trend: "down",
  },
];
export const mockSalesHistory: SalesDataPoint[] = [
  { date: "Sep 01", current: 4800, previous: 4400 },
  { date: "Sep 10", current: 5400, previous: 4900 },
  { date: "Sep 20", current: 5120, previous: 5300 },
  { date: "Oct 01", current: 6300, previous: 5500 },
  { date: "Oct 10", current: 6100, previous: 5900 },
  { date: "Oct 20", current: 6800, previous: 6100 },
  { date: "Oct 30", current: 7400, previous: 6400 },
];

export const mockRecentOrders: RecentOrder[] = [
  {
    id: "#FC-9842",
    customerName: "Ram poudel",
    customerInitials: "RP",
    customerAvatarBg: "bg-teal-500 text-white",
    date: "Oct 24, 2023",
    total: 1240.0,
    status: "Delivered",
  },
  {
    id: "#FC-9841",
    customerName: "Shyam poudel",
    customerInitials: "SP",
    customerAvatarBg: "bg-slate-400 text-white",
    date: "Oct 24, 2023",
    total: 450.5,
    status: "Processing",
  },
  {
    id: "#FC-9840",
    customerName: "Gopal poudel",
    customerInitials: "GP",
    customerAvatarBg: "bg-indigo-300 text-slate-800",
    date: "Oct 23, 2023",
    total: 2100.0,
    status: "Delivered",
  },
];
