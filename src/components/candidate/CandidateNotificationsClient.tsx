"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Plus, Trash2 } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Tabs,
  ToggleSwitch,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { JobAlert, NotificationItem } from "@/types";

interface CandidateNotificationsClientProps {
  initialNotifications: NotificationItem[];
  initialAlerts: JobAlert[];
}

export function CandidateNotificationsClient({
  initialNotifications,
  initialAlerts,
}: CandidateNotificationsClientProps) {
  const { showToast } = usePortalState();
  const [activeTab, setActiveTab] = useState<"notifications" | "alerts">(
    "notifications"
  );
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);
  const [alerts, setAlerts] = useState<JobAlert[]>(initialAlerts);

  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertKeywords, setAlertKeywords] = useState("");
  const [alertCity, setAlertCity] = useState("Bengaluru · Remote");
  const [alertFreq, setAlertFreq] = useState<JobAlert["frequency"]>("Daily");
  const [alertSalary, setAlertSalary] = useState("₹18 LPA+");

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast("All notifications marked as read.", "info");
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const createAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle.trim() || !alertKeywords.trim()) {
      showToast("Alert title and skills/keywords are required.", "warning");
      return;
    }

    const nextAlert: JobAlert = {
      id: `alert-${Date.now()}`,
      title: alertTitle.trim(),
      keywords: alertKeywords.trim(),
      locations: alertCity,
      jobType: "Full Time",
      frequency: alertFreq,
      minSalaryLpa: alertSalary,
      deliveryChannel: "Email",
      isActive: true,
      matchedJobsCount: 4,
      createdAt: "Just now",
    };

    setAlerts((prev) => [nextAlert, ...prev]);
    setAlertModalOpen(false);
    setAlertTitle("");
    setAlertKeywords("");
    showToast(`Created job alert "${nextAlert.title}" (demo session).`, "success");
  };

  return (
    <DashboardShell
      role="candidate"
      title="Notifications & Job Alerts"
      subtitle="Stay ahead of recruiter replies, interview updates, and custom INR role alerts."
      headerActions={
        activeTab === "notifications" ? (
          <Button
            variant="outline"
            size="sm"
            pill
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark All Read
          </Button>
        ) : (
          <Button
            variant="emerald"
            size="sm"
            pill
            onClick={() => setAlertModalOpen(true)}
          >
            <Plus className="h-3.5 w-3.5" />
            Create Job Alert
          </Button>
        )
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        <Tabs
          items={[
            {
              id: "notifications",
              label: "Notifications",
              count: unreadCount,
            },
            { id: "alerts", label: "Custom Job Alerts", count: alerts.length },
          ]}
          activeId={activeTab}
          onChange={(id) => setActiveTab(id as "notifications" | "alerts")}
        />
      </div>

      {activeTab === "notifications" ? (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <article
              key={notif.id}
              className={cn(
                "flex flex-col justify-between gap-4 rounded-3xl border p-5 shadow-card sm:flex-row sm:items-center",
                notif.isRead
                  ? "border-slate-200/70 bg-white"
                  : "border-blue-200 bg-blue-50/45"
              )}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={cn(
                    "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                    notif.isRead
                      ? "bg-slate-100 text-slate-500"
                      : "bg-blue-600 text-white"
                  )}
                >
                  <Bell className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={notif.isRead ? "slate" : "blue"}>
                      {notif.category}
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {notif.timestamp}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-heading text-sm font-bold text-slate-900 sm:text-base">
                    {notif.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {notif.message}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {notif.actionHref && (
                  <Link
                    href={notif.actionHref}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-600 hover:border-blue-300"
                  >
                    Open
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => toggleRead(notif.id)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  {notif.isRead ? "Mark unread" : "Mark read"}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <article
              key={alert.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={alert.isActive ? "emerald" : "slate"}>
                      {alert.isActive ? "Active" : "Paused"}
                    </Badge>
                    <Badge variant="blue">{alert.frequency}</Badge>
                    <Badge variant="amber">{alert.minSalaryLpa}</Badge>
                  </div>
                  <h2 className="mt-2 font-heading text-base font-bold text-slate-900">
                    {alert.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Keywords: <span className="font-semibold">{alert.keywords}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Hubs: {alert.locations} · {alert.deliveryChannel} ·{" "}
                    {alert.matchedJobsCount} matching jobs
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <ToggleSwitch
                    checked={alert.isActive}
                    onChange={(val) =>
                      setAlerts((prev) =>
                        prev.map((a) =>
                          a.id === alert.id ? { ...a, isActive: val } : a
                        )
                      )
                    }
                    label={alert.isActive ? "On" : "Off"}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setAlerts((prev) => prev.filter((a) => a.id !== alert.id));
                      showToast(`Deleted alert "${alert.title}".`, "info");
                    }}
                    aria-label={`Delete ${alert.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={alertModalOpen}
        onClose={() => setAlertModalOpen(false)}
        title="Create Custom Job Alert"
        subtitle="Get matched openings tailored to your stack and expected CTC."
      >
        <form onSubmit={createAlert} className="space-y-4">
          <FormField label="Alert Title" htmlFor="alert-title" required>
            <Input
              id="alert-title"
              value={alertTitle}
              onChange={(e) => setAlertTitle(e.target.value)}
              placeholder="e.g., Remote Python & Django Architect"
            />
          </FormField>

          <FormField label="Skills / Keywords" htmlFor="alert-keywords" required>
            <Input
              id="alert-keywords"
              value={alertKeywords}
              onChange={(e) => setAlertKeywords(e.target.value)}
              placeholder="Python, Django REST, Next.js"
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Target Cities" htmlFor="alert-city">
              <Input
                id="alert-city"
                value={alertCity}
                onChange={(e) => setAlertCity(e.target.value)}
              />
            </FormField>
            <FormField label="Alert Cadence" htmlFor="alert-freq">
              <Select
                id="alert-freq"
                value={alertFreq}
                onChange={(e) =>
                  setAlertFreq(e.target.value as JobAlert["frequency"])
                }
              >
                <option value="Instant">Instant</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
              </Select>
            </FormField>
          </div>

          <FormField label="Minimum Package" htmlFor="alert-ctc">
            <Input
              id="alert-ctc"
              value={alertSalary}
              onChange={(e) => setAlertSalary(e.target.value)}
            />
          </FormField>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setAlertModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="emerald" pill>
              Save Alert (Demo)
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
