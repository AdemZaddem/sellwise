export type Notification = {
  id: string;
  type: "approved" | "pending" | "rejected";
  title: string;
  description: string;
  time: string;
  read: boolean;
};

export const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "approved",
    title: "Your listing was approved",
    description: '"iPhone 12 Pro - Good Condition" is now live and visible to buyers.',
    time: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    type: "pending",
    title: "Store under review",
    description: '"Adem\'s Electronics" has been submitted and is pending approval.',
    time: "5 hours ago",
    read: false,
  },
  {
    id: "3",
    type: "rejected",
    title: "Listing rejected",
    description: '"Used Laptop" didn\'t meet our listing guidelines. Tap to see why.',
    time: "1 day ago",
    read: true,
  },
  {
    id: "4",
    type: "approved",
    title: "Your store was approved",
    description: '"Adem\'s Electronics" is now live. Start adding listings!',
    time: "3 days ago",
    read: true,
  },
];