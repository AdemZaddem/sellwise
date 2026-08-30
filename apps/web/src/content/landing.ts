export const nav = {
  logo: "SellWise",
//   anchorLinks: [{ label: "How it Works", href: "#how-it-works" }],
//   routeLinks: [{ label: "Browse Stores", href: "/browse" }],
  login: "Log In",
  cta: "Get Started",
} as const;

export const hero = {
  eyebrow: "For sellers, by sellers",
  heading: "The Marketplace Platform Built for Serious Sellers.",
  subheading:
    "From solo sellers to growing teams, SellWise gives you the infrastructure to run a real online business — without the overhead.",
  primaryCta: "Get Started",
  secondaryCta: "Explore Stores",
} as const;

export const earlyAccess = {
  heading: "Join early. Grow with us.",
  subheading:
    "SellWise is just getting started — be one of the first sellers to open a store.",
  points: [
    {
      icon: "Rocket",
      title: "Early Access",
      description: "Get in before the platform grows.",
    },
    {
      icon: "Target",
      title: "Shape the Platform",
      description: "Your feedback directly influences what we build.",
    },
    {
      icon: "TrendingUp",
      title: "Grow From Day One",
      description: "Build your audience as we grow together.",
    },
  ],
} as const;

// src/content/landing.ts (add to existing file)

export const howItWorks = {
  heading: "How It Works",
  subheading: "Four steps from sign-up to your first sale.",
  steps: [
    {
      icon: "Store",
      title: "Launch your store",
      description:
        "Set up a fully branded storefront in minutes. No development, no technical setup required.",
    },
    {
      icon: "LayoutGrid",
      title: "Organize your catalog",
      description:
        "List products across categories tailored to your business — from electronics to services to handmade goods.",
    },
    {
      icon: "Users",
      title: "Delegate with confidence",
      description:
        "Add team members with defined roles and permissions, so your store runs smoothly even when you're not the one managing it.",
    },
    {
      icon: "MessageCircle",
      title: "Communicate directly",
      description:
        "Built-in messaging lets you coordinate with buyers on your terms — no external tools, no lost conversations.",
    },
  ],
} as const;

export const features = {
  heading: "Everything you need to run your store",
  subheading: "Built for sellers who treat this like a real business.",
  items: [
    {
      icon: "Store",
      title: "Dedicated Storefronts",
      description: "Every store gets its own space, fully managed and fully yours.",
    },
    {
      icon: "ShieldCheck",
      title: "Role-Based Access",
      description: "Assign owners, admins, and members with the right level of control for each.",
    },
    {
      icon: "MessageCircle",
      title: "Direct Messaging",
      description: "Communicate with buyers in one place, without third-party apps.",
    },
    {
      icon: "Tags",
      title: "Flexible Categorization",
      description: "Structure your catalog the way your business actually works.",
    },
  ],
} as const;

export const demo = {
  heading: "See it in action",
  subheading: "A look at the store dashboard sellers use every day.",
} as const;

export const finalCta = {
  heading: "Your store, on your terms.",
  subheading: "Get started today — no credit card required.",
  cta: "Create Your Store",
} as const;

// src/content/landing.ts (add to existing file)

export const footer = {
  logo: "SellWise",
  tagline: "Infrastructure for the modern marketplace.",
  columns: [
    {
      heading: "Product",
      links: ["Features", "How it Works"],
    },
    {
      heading: "Company",
      links: ["About", "Blog", "Contact"],
    },
    {
      heading: "Legal",
      links: ["Privacy", "Terms"],
    },
  ],
  copyright: "© 2026 SellWise",
} as const;