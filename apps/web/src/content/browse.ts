export const browse = {
  heading: "All Products",
  searchPlaceholder: "Search products, stores, categories...",
  categories: [
    "All Categories",
    "Electronics",
    "Fashion",
    "Home & Furniture",
    "Vehicles",
    "Services",
    "Handmade",
    "Books & Hobbies",
  ],
  filters: {
    condition: {
      label: "Condition",
      options: ["New", "Used - Like New", "Used - Good"],
    },
    stock: {
      label: "Stock Status",
      options: ["In Stock", "Out of Stock", "Coming Soon"],
    },
    location: {
      label: "Location",
      options: ["Tunis", "Sfax", "Sousse", "Other"],
    },
  },
  sortOptions: ["Newest first", "Price: Low to High", "Price: High to Low"],
} as const;

export const placeholderProducts = Array.from({ length: 8 }, (_, i) => ({
  id: `${i + 1}`,
  title: "Product Title Here",
  price: [120, 85, 45, 300, 60, 220, 15, 95][i],
  storeName: "Store Name",
  stockStatus: ["In Stock", "In Stock", "Coming Soon", "In Stock", "Out of Stock", "In Stock", "In Stock", "In Stock"][i],
}));