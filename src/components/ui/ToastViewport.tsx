"use client";

import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { usePortalState } from "@/context/PortalStateContext";
import { cn } from "@/lib/utils";

export function ToastViewport() {
  const { toasts, dismissToast } = usePortalState();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "flex items-start gap-3 rounded-2xl border bg-white px-4 py-3 text-sm shadow-xl shadow-slate-900/12",
            toast.variant === "success" && "border-emerald-200 text-slate-800",
            toast.variant === "info" && "border-blue-200 text-slate-800",
            toast.variant === "warning" && "border-amber-200 text-slate-800"
          )}
        >
          {toast.variant === "success" && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          )}
          {toast.variant === "info" && (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
          )}
          {toast.variant === "warning" && (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          )}
          <p className="flex-1 text-xs font-medium leading-relaxed text-slate-700">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
