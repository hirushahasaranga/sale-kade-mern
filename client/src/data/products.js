export const STORAGE_KEY = "sale-kade-products-smooth-v1";

export const DEFAULT_PRODUCTS = [
  {
    id: "product-1",
    name: "Fresh Orange Pack",
    category: "Groceries",
    price: 1250,
    oldPrice: 1450,
    stock: 18,
    featured: true,
    description: "Fresh, juicy oranges selected for everyday family use.",
    image:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-2",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 8990,
    oldPrice: 9990,
    stock: 9,
    featured: true,
    description:
      "Comfortable wireless headphones with balanced, clear sound.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-3",
    name: "Premium Sneakers",
    category: "Fashion",
    price: 7490,
    oldPrice: 8500,
    stock: 13,
    featured: true,
    description:
      "Lightweight everyday sneakers with a clean modern finish.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-4",
    name: "Smart Watch",
    category: "Electronics",
    price: 12990,
    oldPrice: 14990,
    stock: 6,
    featured: true,
    description:
      "Track activities, notifications, sleep and daily goals.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-5",
    name: "Coffee Collection",
    category: "Groceries",
    price: 3200,
    oldPrice: 3650,
    stock: 20,
    featured: true,
    description:
      "A rich coffee collection for calm and energetic mornings.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-6",
    name: "Minimal Backpack",
    category: "Fashion",
    price: 5990,
    oldPrice: 6500,
    stock: 11,
    featured: false,
    description:
      "A spacious and stylish backpack for work, study or travel.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-7",
    name: "Kitchen Blender",
    category: "Home",
    price: 10990,
    oldPrice: 11990,
    stock: 7,
    featured: false,
    description:
      "A powerful blender for smoothies, juices and meal preparation.",
    image:
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=86",
  },
  {
    id: "product-8",
    name: "Skin Care Set",
    category: "Beauty",
    price: 6850,
    oldPrice: 7600,
    stock: 15,
    featured: true,
    description:
      "A gentle daily skin care collection for a fresh, clean look.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=86",
  },
];

export const EMPTY_PRODUCT_FORM = {
  name: "",
  category: "Groceries",
  price: "",
  oldPrice: "",
  stock: "",
  description: "",
  image: "",
  featured: false,
};

export function formatPrice(value) {
  return `Rs. ${Number(value || 0).toLocaleString("en-LK")}`;
}

export function loadProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return DEFAULT_PRODUCTS;
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : DEFAULT_PRODUCTS;
  } catch (error) {
    console.error("Unable to load products:", error);

    return DEFAULT_PRODUCTS;
  }
}