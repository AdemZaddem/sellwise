// Fake data

export const mockStore = {
  id: "1",
  name: "Adem's Electronics",
  role: "OWNER" as const,
  status: "APPROVED" as const,
};

export const mockStats = {
  activeListings: 12,
  pendingReview: 2,
  teamMembers: 3,
};

export const mockRecentListings = [
  { id: "1", title: "iPhone 12 Pro - Good Condition", price: 250, status: "APPROVED" },
  { id: "2", title: "Used Gaming Chair", price: 180, status: "PENDING" },
  { id: "3", title: "Bluetooth Speaker", price: 65, status: "REJECTED" },
];

export const mockTeam = [
  { id: "1", name: "Adem Zaddem (You)", role: "OWNER" },
  { id: "2", name: "Sarah Ben Ali", role: "ADMIN" },
  { id: "3", name: "Karim Trabelsi", role: "MEMBER" },
];

export const mockListings = [
  {
    id: "LST-0231",
    title: "iPhone 12 Pro - Good Condition",
    category: "Electronics",
    price: 250,
    stock: "In Stock",
    status: "APPROVED",
    addedBy: "Adem Zaddem",
    date: "Aug 26, 2026",
  },
  {
    id: "LST-0230",
    title: "Used Gaming Chair",
    category: "Home & Furniture",
    price: 180,
    stock: "In Stock",
    status: "PENDING",
    addedBy: "Karim Trabelsi",
    date: "Aug 27, 2026",
  },
  {
    id: "LST-0225",
    title: "Bluetooth Speaker",
    category: "Electronics",
    price: 65,
    stock: "Out of Stock",
    status: "REJECTED",
    addedBy: "Sarah Ben Ali",
    date: "Aug 24, 2026",
  },
  {
    id: "LST-0219",
    title: "Wireless Mouse",
    category: "Electronics",
    price: 35,
    stock: "Coming Soon",
    status: "APPROVED",
    addedBy: "Adem Zaddem",
    date: "Aug 20, 2026",
  },
];


export const mockTeamFull = [
  {
    id: "1",
    name: "Adem Zaddem (You)",
    email: "adem@example.com",
    role: "OWNER",
    joined: "Jan 12, 2026",
    listingsAdded: 9,
  },
  {
    id: "2",
    name: "Sarah Ben Ali",
    email: "sarah@example.com",
    role: "ADMIN",
    joined: "Mar 3, 2026",
    listingsAdded: 3,
  },
  {
    id: "3",
    name: "Karim Trabelsi",
    email: "karim@example.com",
    role: "MEMBER",
    joined: "Jun 18, 2026",
    listingsAdded: 2,
  },
];

export const mockPendingInvites = [
  { id: "1", email: "mohamed@example.com" },
];