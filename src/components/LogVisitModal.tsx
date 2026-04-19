"use client";

import { useTranslations } from "next-intl";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function LogVisitModal({ open, onClose }: Props) {
  const t = useTranslations("logVisit");
  const c = useTranslations("common");
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/25 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="log-visit-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-card-border bg-card p-6 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="log-visit-title" className="text-lg font-semibold">
            {t("title")}
          </h2>
          <button
            type="button"
            className="rounded-lg p-2 text-muted hover:bg-accent hover:text-foreground"
            onClick={onClose}
            aria-label={c("cancel")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1 block text-sm font-medium">{t("when")}</label>
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="date"
                className="h-11 w-full rounded-lg border border-card-border bg-background px-3 text-sm"
              />
              <input
                type="time"
                className="h-11 w-full rounded-lg border border-card-border bg-background px-3 text-sm"
              />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Weight (kg)", "Fat %", "Water %", "Muscle (kg)"].map((label) => (
              <div key={label}>
                <label className="mb-1 block text-xs font-medium text-muted">
                  {label}
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="h-11 w-full rounded-lg border border-card-border bg-background px-3 text-sm"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t("note")} ({c("optional")})
            </label>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="sticky bottom-0 flex gap-2 border-t border-card-border bg-card pt-4">
            <button
              type="button"
              className="h-11 flex-1 rounded-lg border border-card-border text-sm font-medium hover:bg-accent"
              onClick={onClose}
            >
              {c("cancel")}
            </button>
            <button
              type="submit"
              className="h-11 flex-1 rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              {t("save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
