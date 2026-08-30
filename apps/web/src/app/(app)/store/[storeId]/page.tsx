import { mockStats, mockRecentListings, mockTeam } from "@/content/store-dashboard";

const statusStyles: Record<string, string> = {
  APPROVED: "bg-success/15 text-success",
  PENDING: "bg-warning/15 text-warning",
  REJECTED: "bg-destructive/15 text-destructive",
};

export default function StoreOverviewPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-xl font-bold text-foreground">
            Overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back — here&apos;s what&apos;s happening with your store.
          </p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs text-muted-foreground">Active Listings</p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {mockStats.activeListings}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs text-muted-foreground">Pending Review</p>
          <p className="mt-2 text-2xl font-bold text-warning">
            {mockStats.pendingReview}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs text-muted-foreground">Team Members</p>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {mockStats.teamMembers}
          </p>
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">
          Recent Listings
        </h3>
        <div className="divide-y divide-border">
          {mockRecentListings.map((listing) => (
            <div key={listing.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-muted" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {listing.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{listing.price} TND</p>
                </div>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[listing.status]}`}
              >
                {listing.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Team</h3>
        <div className="divide-y divide-border">
          {mockTeam.map((member) => (
            <div key={member.id} className="flex items-center gap-3 py-3">
              <div className="h-9 w-9 rounded-full bg-secondary" />
              <div>
                <p className="text-sm font-semibold text-foreground">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}