"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Clock, XCircle } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { mockNotifications, type Notification } from "@/content/notifications";

const iconMap = {
  approved: { Icon: CheckCircle2, bg: "bg-success/15", color: "text-success" },
  pending: { Icon: Clock, bg: "bg-warning/15", color: "text-warning" },
  rejected: { Icon: XCircle, bg: "bg-destructive/15", color: "text-destructive" },
};

export const NotificationPanel = () => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary"
          >
            <Bell className="h-4.5 w-4.5 text-foreground" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground">
                {unreadCount}
              </span>
            )}
          </button>
        }
      />

      <PopoverContent align="end" className="w-96 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs font-medium text-muted-foreground hover:text-primary"
            >
              Mark all as read
            </button>
          )}
        </div>

        <div className="max-h-96 overflow-y-auto">
          {notifications.map((notif) => {
            const { Icon, bg, color } = iconMap[notif.type];
            return (
              <div
                key={notif.id}
                className={`flex gap-3 border-b border-border px-4 py-3 last:border-b-0 ${
                  !notif.read ? "bg-primary/[0.03]" : ""
                }`}
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${bg}`}>
                  <Icon className={`h-4 w-4 ${color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">{notif.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {notif.description}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{notif.time}</p>
                </div>
                {!notif.read && (
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-border py-2 text-center">
          <button className="text-xs font-medium text-muted-foreground hover:text-primary">
            View all notifications
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};