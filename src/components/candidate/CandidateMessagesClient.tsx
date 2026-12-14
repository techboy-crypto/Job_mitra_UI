"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { DashboardShell } from "@/components/layout";
import { Badge, Button, CompanyAvatar, Input } from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";
import type { MessageThread } from "@/types";

interface CandidateMessagesClientProps {
  initialThreads: MessageThread[];
}

export function CandidateMessagesClient({
  initialThreads,
}: CandidateMessagesClientProps) {
  const { showToast } = usePortalState();
  const [threads, setThreads] = useState<MessageThread[]>(initialThreads);
  const [selectedId, setSelectedId] = useState(initialThreads[0]?.id ?? "");
  const [draft, setDraft] = useState("");

  const activeThread =
    threads.find((t) => t.id === selectedId) ?? threads[0] ?? null;

  const handleSelectThread = (id: string) => {
    setSelectedId(id);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;

    const text = draft.trim();
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastUpdated: "Just now",
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  from: "me",
                  text,
                  timestamp: "Just now",
                },
              ],
            }
          : t
      )
    );
    setDraft("");
    showToast("Reply added to demo conversation.", "success");
  };

  return (
    <DashboardShell
      role="candidate"
      title="Recruiter Messages"
      subtitle="Respond directly to interview coordinators and hiring managers."
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card lg:grid-cols-12">
        {/* Thread List */}
        <div className="border-b border-slate-100 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-heading text-sm font-bold text-slate-900">
              Conversations ({threads.length})
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {threads.map((thread) => {
              const active = thread.id === activeThread?.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => handleSelectThread(thread.id)}
                  className={cn(
                    "flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer",
                    active ? "bg-blue-50/75" : "hover:bg-slate-50"
                  )}
                >
                  <CompanyAvatar
                    initials={thread.contactName
                      .split(" ")
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join("")}
                    color="#2563eb"
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate font-heading text-sm font-bold text-slate-900">
                        {thread.contactName}
                      </p>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {thread.lastUpdated}
                      </span>
                    </div>
                    <p className="truncate text-xs text-slate-500">
                      {thread.companyOrRole}
                    </p>
                    <p className="mt-1 truncate text-xs font-medium text-slate-700">
                      {thread.subject}
                    </p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[10px] font-bold text-white">
                      {thread.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Conversation */}
        <div className="flex flex-col lg:col-span-7">
          {activeThread ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="font-heading text-base font-bold text-slate-900">
                    {activeThread.contactName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {activeThread.companyOrRole}
                  </p>
                </div>
                <Badge variant="emerald">{activeThread.statusLabel}</Badge>
              </div>

              <div className="flex-1 space-y-3 bg-slate-50/50 p-5">
                {activeThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col max-w-md rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm",
                      msg.from === "me"
                        ? "ml-auto bg-blue-600 text-white"
                        : "bg-white text-slate-700 border border-slate-200/80"
                    )}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={cn(
                        "mt-1 text-[10px]",
                        msg.from === "me" ? "text-blue-100" : "text-slate-400"
                      )}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSend}
                className="flex items-center gap-2.5 border-t border-slate-100 bg-white p-4"
              >
                <div className="flex-1">
                  <Input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a reply to recruiter..."
                    aria-label="Message reply"
                  />
                </div>
                <Button type="submit" variant="primary" pill>
                  <Send className="h-4 w-4" />
                  Send
                </Button>
              </form>
            </>
          ) : (
            <div className="p-10 text-center text-sm text-slate-500">
              Select a conversation to view messages.
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
