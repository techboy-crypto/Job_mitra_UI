"use client";

import React, { useState } from "react";
import { Lock, ShieldAlert } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  FormField,
  Input,
  Modal,
  Tabs,
  ToggleSwitch,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { formatInr } from "@/lib/utils";
import type { PaymentRecord } from "@/types";

interface CandidateSettingsClientProps {
  payments: PaymentRecord[];
}

export function CandidateSettingsClient({
  payments,
}: CandidateSettingsClientProps) {
  const { openToWork, setOpenToWork, showToast } = usePortalState();
  const [activeTab, setActiveTab] = useState<"security" | "privacy" | "billing">(
    "security"
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappReminders, setWhatsappReminders] = useState(true);
  const [deactivateOpen, setDeactivateOpen] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || newPassword.length < 6) {
      showToast(
        "Enter your current password and a new password of at least 6 characters.",
        "warning"
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("New password and confirmation do not match.", "warning");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showToast(
      "Password updated for current demo preview session.",
      "success"
    );
  };

  return (
    <DashboardShell
      role="candidate"
      title="Account Settings"
      subtitle="Manage password security, notification preferences, privacy controls, and invoices."
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        <Tabs
          items={[
            { id: "security", label: "Security & Password" },
            { id: "privacy", label: "Privacy & Alerts" },
            { id: "billing", label: "Plan & Invoices" },
          ]}
          activeId={activeTab}
          onChange={(id) =>
            setActiveTab(id as "security" | "privacy" | "billing")
          }
        />

        <div className="mt-6">
          {activeTab === "security" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={handlePasswordSubmit}
                className="space-y-4 lg:col-span-7"
              >
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Change Password
                </h2>
                <FormField label="Current Password" htmlFor="set-cur-pass" required>
                  <Input
                    id="set-cur-pass"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    leftIcon={<Lock className="h-4 w-4" />}
                  />
                </FormField>
                <FormField label="New Password" htmlFor="set-new-pass" required>
                  <Input
                    id="set-new-pass"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                  />
                </FormField>
                <FormField
                  label="Confirm New Password"
                  htmlFor="set-conf-pass"
                  required
                >
                  <Input
                    id="set-conf-pass"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </FormField>
                <Button type="submit" variant="primary" pill>
                  Update Password (Demo)
                </Button>
              </form>

              <div className="rounded-2xl border border-rose-200/80 bg-rose-50/55 p-5 lg:col-span-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-rose-900">
                      Pause or Deactivate Account
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-rose-800">
                      Temporarily hide your profile when you accept an offer, or
                      request full account deletion once connected to backend auth.
                    </p>
                    <Button
                      variant="danger"
                      size="sm"
                      pill
                      className="mt-4"
                      onClick={() => setDeactivateOpen(true)}
                    >
                      Deactivate Account (Demo)
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <ToggleSwitch
                  checked={openToWork}
                  onChange={(val) => {
                    setOpenToWork(val);
                    showToast("Recruiter search visibility updated.", "info");
                  }}
                  label="Show Profile to Verified Recruiters"
                  description="Include my resume and notice availability in Talent Pool searches"
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <ToggleSwitch
                  checked={emailAlerts}
                  onChange={(val) => {
                    setEmailAlerts(val);
                    showToast("Email job digest setting updated.", "info");
                  }}
                  label="Weekly Salary & Role Digest Emails"
                  description="Receive matching Bengaluru, Mumbai, Delhi NCR & Remote jobs"
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <ToggleSwitch
                  checked={whatsappReminders}
                  onChange={(val) => {
                    setWhatsappReminders(val);
                    showToast("Interview reminder setting updated.", "info");
                  }}
                  label="SMS & WhatsApp Interview Reminders"
                  description="Get reminders 2 hours ahead of confirmed interview loops"
                />
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center">
                <div>
                  <Badge variant="emerald">Active Plan · Demo</Badge>
                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                    JobMitra Pro Candidate ({formatInr(499)}/month)
                  </h2>
                  <p className="text-xs text-slate-600">
                    3x higher recruiter visibility, unlimited ATS CV checks, and
                    15 custom alerts.
                  </p>
                </div>
                <ButtonLink href="/pricing" variant="primary" size="sm" pill>
                  Compare Plans
                </ButtonLink>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-135 text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="py-3 pr-4">Invoice</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Plan / Description</th>
                      <th className="py-3 pr-4">Method</th>
                      <th className="py-3 pr-4">Amount</th>
                      <th className="py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((pay) => (
                      <tr key={pay.id}>
                        <td className="py-3 pr-4 font-semibold text-slate-900">
                          {pay.invoiceNumber}
                        </td>
                        <td className="py-3 pr-4 text-slate-600">{pay.date}</td>
                        <td className="py-3 pr-4 text-slate-700">
                          {pay.description}
                        </td>
                        <td className="py-3 pr-4 text-slate-500">
                          {pay.method}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-slate-900">
                          {formatInr(pay.amountInr)}
                        </td>
                        <td className="py-3 text-right">
                          <Badge variant={getStatusBadgeVariant(pay.status)}>
                            {pay.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        open={deactivateOpen}
        onClose={() => setDeactivateOpen(false)}
        title="Confirm Account Deactivation (Demo)"
        subtitle="Your demo profile would pause recruiter visibility without erasing static mock data."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeactivateOpen(false)}>
              Keep Active
            </Button>
            <Button
              variant="danger"
              pill
              onClick={() => {
                setOpenToWork(false);
                setDeactivateOpen(false);
                showToast(
                  "Demo account paused — recruiter search visibility disabled.",
                  "info"
                );
              }}
            >
              Pause Account
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          In production, Django backend auth handles account deactivation workflows
          with confirmation emails. Here in frontend demo mode, pausing sets your
          Open to Work status to hidden.
        </p>
      </Modal>
    </DashboardShell>
  );
}
