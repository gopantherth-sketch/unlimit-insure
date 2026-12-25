"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { LineHandoff } from "@/lib/contact";

// UNL#93: /advisor publishes the customer's car here, so the LINE buttons outside the page content
// (header, phone bar, footer) open LINE with the same message instead of dropping the car.
let current: LineHandoff | null = null;
const listeners = new Set<() => void>();

function set(next: LineHandoff | null) {
  current = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export const usePageLineMessage = () => useSyncExternalStore(subscribe, () => current, () => null);

/** Publish while the calling component is mounted. Pass null when the customer has not chosen anything. */
export function usePublishLineMessage(message: string | null, phoneUrl?: string) {
  useEffect(() => {
    if (!message) return;
    const mine: LineHandoff = { message, phoneUrl };
    set(mine);
    return () => {
      if (current === mine) set(null);
    };
  }, [message, phoneUrl]);
}
