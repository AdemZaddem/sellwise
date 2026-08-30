// src/app/(app)/store/[storeId]/team/page.tsx
"use client";

import { useState } from "react";
import { mockTeamFull, mockPendingInvites } from "@/content/store-dashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function StoreTeamPage() {
  const [team, setTeam] = useState(mockTeamFull);
  const [invites, setInvites] = useState(mockPendingInvites);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("MEMBER");

  function handleInvite() {
    if (!inviteEmail.trim()) return;
    setInvites((prev) => [...prev, { id: crypto.randomUUID(), email: inviteEmail }]);
    setInviteEmail("");
    // TODO: real invite email + DB row once stores-service exists
  }

  function handleRoleChange(memberId: string, newRole: string) {
    setTeam((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: newRole } : m)),
    );
  }

  function handleRemove(memberId: string) {
    setTeam((prev) => prev.filter((m) => m.id !== memberId));
  }

  function handleCancelInvite(inviteId: string) {
    setInvites((prev) => prev.filter((i) => i.id !== inviteId));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-xl font-bold text-foreground">Team</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage who has access to your store and what they can do.
        </p>
      </div>

      {/* INVITE */}
      <div className="mb-6 rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-1 text-sm font-semibold text-foreground">
          Invite a Team Member
        </h3>
        <p className="mb-4 text-xs text-muted-foreground">
          They&apos;ll receive an invite by email to join this store.
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Enter email address..."
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            className="flex-1"
          />
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          >
            <option value="ADMIN">Admin</option>
            <option value="MEMBER">Member</option>
          </select>
          <Button onClick={handleInvite}>Send Invite</Button>
        </div>
      </div>

      {/* MEMBERS TABLE */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <th className="px-4 py-3 font-medium">Member</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Joined</th>
              <th className="px-4 py-3 font-medium">Listings Added</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {team.map((member) => (
              <tr key={member.id}>
                <td className="flex items-center gap-3 px-4 py-3">
                  <div className="h-9 w-9 shrink-0 rounded-full bg-secondary" />
                  <div>
                    <p className="font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {member.role === "OWNER" ? (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                      Owner
                    </span>
                  ) : (
                    <select
                      value={member.role}
                      onChange={(e) => handleRoleChange(member.id, e.target.value)}
                      className="rounded-lg border border-border bg-card px-2 py-1 text-xs text-foreground"
                    >
                      <option value="ADMIN">Admin</option>
                      <option value="MEMBER">Member</option>
                    </select>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{member.joined}</td>
                <td className="px-4 py-3 text-foreground">{member.listingsAdded}</td>
                <td className="px-4 py-3">
                  {member.role !== "OWNER" && (
                    <button
                      onClick={() => handleRemove(member.id)}
                      className="text-xs font-semibold text-destructive"
                    >
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PENDING INVITES */}
      {invites.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-1 text-sm font-semibold text-foreground">
            Pending Invites
          </h3>
          <p className="mb-4 text-xs text-muted-foreground">
            Invites that haven&apos;t been accepted yet.
          </p>
          <div className="divide-y divide-border">
            {invites.map((invite) => (
              <div key={invite.id} className="flex items-center justify-between py-3">
                <span className="text-sm text-foreground">{invite.email}</span>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning">
                    Awaiting response
                  </span>
                  <button
                    onClick={() => handleCancelInvite(invite.id)}
                    className="text-xs text-muted-foreground hover:text-destructive"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}