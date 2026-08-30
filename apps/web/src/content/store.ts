// src/content/store.ts
export const createStore = {
  heading: "Open your store",
  subheading: "Tell us a bit about your store. You can add products once it's approved.",
  nameLabel: "Store Name",
  namePlaceholder: "Adem's Electronics",
  descriptionLabel: "Description",
  descriptionPlaceholder: "What do you sell? What makes your store worth checking out?",
  locationLabel: "Location",
  locationPlaceholder: "Tunis, Tunisia",
  submitCta: "Submit for Review",
  pendingHeading: "Your store is under review",
  pendingBody:
    "We review every new store before it goes live — this usually takes less than 24 hours. We'll notify you as soon as it's approved.",
} as const;