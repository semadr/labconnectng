import { rvaasPackages } from "@/components/lc/content";

export const ORDER_STEPS = [
  { id: "submitted", label: "Paper received" },
  { id: "in_progress", label: "Designing your visuals" },
  { id: "review", label: "Ready for your review" },
  { id: "delivered", label: "Delivered" },
] as const;

export type OrderStatus = (typeof ORDER_STEPS)[number]["id"];

export function statusLabel(status: string) {
  return ORDER_STEPS.find((s) => s.id === status)?.label ?? status;
}

/** Index of the current step; every step up to and including it counts as done. */
export function stepIndex(status: string) {
  return ORDER_STEPS.findIndex((s) => s.id === status);
}

export function findPackage(id: string | undefined) {
  return rvaasPackages.items.find((p) => p.id === id);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
