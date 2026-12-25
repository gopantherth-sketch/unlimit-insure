"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import type { LinePanelProps } from "@/components/contact/LinePanel";
import { isPhone, lineAddUrl, lineMessageUrl, type LineHandoff } from "@/lib/contact";

/**
 * Link to LINE with a prefilled message. Phones open the LINE app. LINE's message links do not work on
 * computers (Windows lands on line.me's own homepage), so there the click opens a panel with a QR code
 * for the phone, the message to copy, and the LINE ID (UNL#92).
 */
export function LineMessageLink({
  message,
  phoneUrl,
  onTrack,
  className,
  children,
}: LineHandoff & { onTrack: () => void; className?: string; children: React.ReactNode }) {
  const [Panel, setPanel] = useState<ComponentType<LinePanelProps> | null>(null);
  const [open, setOpen] = useState(false);
  const loading = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPhone(navigator)) return onTrack();
    e.preventDefault();
    // A second click while the panel is still loading is the same request.
    if (loading.current) return;
    onTrack();
    setOpen(true);
    if (Panel) return;
    loading.current = true;
    // Loaded on the first click: most visitors are on phones and never need it.
    import("@/components/contact/LinePanel")
      .then((m) => setPanel(() => m.LinePanel))
      // The add-friend page works on computers (it shows a QR code).
      .catch(() => {
        // Not if the visitor has moved on to another page meanwhile.
        if (mounted.current) window.location.assign(lineAddUrl);
      })
      .finally(() => {
        loading.current = false;
      });
  };

  return (
    <>
      <a href={lineMessageUrl(message)} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
      {Panel && <Panel open={open} onClose={() => setOpen(false)} message={message} phoneUrl={phoneUrl} />}
    </>
  );
}
