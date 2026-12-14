"use client";

import React, { useState } from "react";
import { Lock, Save } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import {
  Badge,
  Button,
  ButtonLink,
  FormField,
  Input,
  Tabs,
  ToggleSwitch,
  getStatusBadgeVariant,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { formatInr } from "@/lib/utils";
import type { PaymentRecord } from "@/types";

interface EmployerSettingsClientProps {
  payments: PaymentRecord[];
}

export function EmployerSettingsClient({
  payments,
}: EmployerSettingsClientProps) {
  const { showToast } = usePortalState();
  const [activeTab, setActiveTab] = useState<
    "notifications" | "security" | "billing"
  >("notifications");

  const [instantApplicantAlerts, setInstantApplicantAlerts] = useState(true);
  const [autoAckEmail, setAutoAckEmail] = useState(true);
  const [billingEmail, setBillingEmail] = useState("finance@navapay.example.in");
  const [gstin, setGstin] = useState("29AABCN1234F1Z9");

  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      "Employer notification & GST billing preferences updated (demo).",
      "success"
    );
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPass || newPass.length < 6) {
      showToast(
        "Enter your current password and at least 6 characters for the new password.",
        "warning"
      );
      return;
    }
    if (newPass !== confirmPass) {
      showToast("Password confirmation does not match.", "warning");
      return;
    }
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    showToast("Employer account password updated for demo session.", "success");
  };

  return (
    <DashboardShell
      role="employer"
      title="Employer Settings"
      subtitle="Manage team notifications, GST tax invoice settings, password security, and hiring plan billing."
    >
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card">
        <Tabs
          items={[
            { id: "notifications", label: "Team & Tax Settings" },
            { id: "security", label: "Account Security" },
            { id: "billing", label: "Hiring Plan & Invoices" },
          ]}
          activeId={activeTab}
          onChange={(id) =>
            setActiveTab(id as "notifications" | "security" | "billing")
          }
        />

        <div className="mt-6">
          {activeTab === "notifications" && (
            <form onSubmit={handleSavePrefs} className="space-y-5">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <ToggleSwitch
                  checked={instantApplicantAlerts}
                  onChange={setInstantApplicantAlerts}
                  label="Instant High-Match Candidate Emails"
                  description="Notify recruiting owners immediately when 85%+ match applicants apply"
                />
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <ToggleSwitch
                  checked={autoAckEmail}
                  onChange={setAutoAckEmail}
                  label="Automatic Candidate Application Receipt"
                  description="Send instant application confirmation on behalf of NavaPay Technologies"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Billing & GST Invoice Email" htmlFor="emp-bill-mail">
                  <Input
                    id="emp-bill-mail"
                    type="email"
                    value={billingEmail}
                    onChange={(e) => setBillingEmail(e.target.value)}
                  />
                </FormField>
                <FormField label="Company GSTIN" htmlFor="emp-gstin">
                  <Input
                    id="emp-gstin"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                  />
                </FormField>
              </div>

              <Button type="submit" variant="primary" pill>
                <Save className="h-4 w-4" />
                Save Settings (Demo)
              </Button>
            </form>
          )}

          {activeTab === "security" && (
            <form onSubmit={handlePasswordSubmit} className="max-w-lg space-y-4">
              <h2 className="font-heading text-lg font-bold text-slate-900">
                Change Recruiter Account Password
              </h2>
              <FormField label="Current Password" htmlFor="emp-cur-pass" required>
                <Input
                  id="emp-cur-pass"
                  type="password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  leftIcon={<Lock className="h-4 w-4" />}
                />
              </FormField>
              <FormField label="New Password" htmlFor="emp-new-pass" required>
                <Input
                  id="emp-new-pass"
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Minimum 6 characters"
                />
              </FormField>
              <FormField label="Confirm Password" htmlFor="emp-conf-pass" required>
                <Input
                  id="emp-conf-pass"
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                />
              </FormField>
              <Button type="submit" variant="primary" pill>
                Update Password (Demo)
              </Button>
            </form>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center">
                <div>
                  <Badge variant="emerald">Active Subscription</Badge>
                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">
                    Growth Pro Plan ({formatInr(5999)}/month)
                  </h2>
                  <p className="text-xs text-slate-600">
                    15 active job slots, interview scheduler, 3 featured boosts,
                    and 50 CV unlocks monthly.
                  </p>
                </div>
                <ButtonLink href="/pricing" variant="primary" size="sm" pill>
                  Upgrade / Compare Plans
                </ButtonLink>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-135 text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="py-3 pr-4">Invoice</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Description</th>
                      <th className="py-3 pr-4">Payment Method</th>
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
    </DashboardShell>
  );
}
