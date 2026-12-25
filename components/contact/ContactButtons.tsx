"use client";

import { MessageCircle, Phone } from "lucide-react";
import { contact } from "@/content/contact";
import type { ContactPlacement } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { LineMessageLink } from "@/components/contact/LineMessageLink";
import { lineAddUrl, telHref } from "@/lib/contact";
import { usePageLineMessage } from "@/lib/page-line-message";
import { cx } from "@/lib/cx";

type Size = "sm" | "md" | "lg";

// Every size keeps a 44px tap target.
const sizes: Record<Size, string> = {
  sm: "h-11 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-base sm:h-14 sm:px-7",
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:translate-y-px";

/** Buttons around the page content: they carry the car chosen on /advisor (UNL#93). */
const AROUND_PAGE: ContactPlacement[] = ["header", "mobile_bar", "footer"];

/** LINE green button. With `message`, opens a chat with that text prefilled; otherwise the add-friend screen. */
export function LineButton({
  placement,
  message,
  phoneUrl,
  label = contact.labels.line,
  size = "md",
  className,
}: {
  placement: ContactPlacement;
  message?: string;
  phoneUrl?: string;
  label?: string;
  size?: Size;
  className?: string;
}) {
  const page = usePageLineMessage();
  const handoff = page && AROUND_PAGE.includes(placement) ? page : message ? { message, phoneUrl } : null;
  const onTrack = () => track("contact_line", placement);
  const classes = cx(
    base,
    sizes[size],
    "bg-line-600 text-white shadow-[0_2px_4px_rgba(11,19,48,0.06),0_14px_28px_-14px_rgba(6,128,59,0.55)] hover:bg-line-700 active:bg-line-800 focus-visible:ring-line-600",
    className,
  );
  const content = (
    <>
      <MessageCircle aria-hidden className="h-5 w-5" />
      {label}
      <span className="sr-only"> (เปิดแอป LINE)</span>
    </>
  );
  if (handoff) {
    return (
      <LineMessageLink {...handoff} onTrack={onTrack} className={classes}>
        {content}
      </LineMessageLink>
    );
  }
  return (
    <a href={lineAddUrl} target="_blank" rel="noopener noreferrer" onClick={onTrack} className={classes}>
      {content}
    </a>
  );
}

/**
 * Plain text link to LINE or the phone that still counts as a contact click. For places that are
 * server components (the footer) and style their own link instead of using a button.
 */
export function ContactLink({
  kind,
  placement,
  className,
  children,
}: {
  kind: "line" | "call";
  placement: ContactPlacement;
  className?: string;
  children: React.ReactNode;
}) {
  const isLine = kind === "line";
  return (
    <a
      href={isLine ? lineAddUrl : telHref}
      {...(isLine ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => track(isLine ? "contact_line" : "contact_call", placement)}
      className={className}
    >
      {children}
    </a>
  );
}

/** Phone button; `showNumber` prints the number as the label. */
export function CallButton({
  placement,
  showNumber = false,
  size = "md",
  variant = "outline",
  className,
}: {
  placement: ContactPlacement;
  showNumber?: boolean;
  size?: Size;
  variant?: "outline" | "solid" | "onDark";
  className?: string;
}) {
  return (
    <a
      href={telHref}
      onClick={() => track("contact_call", placement)}
      className={cx(
        base,
        sizes[size],
        variant === "solid"
          ? "bg-brand-600 text-white shadow-lift hover:bg-brand-700"
          : variant === "onDark"
            ? "border border-white/40 text-white hover:border-white/70 hover:bg-white/10"
            : "border border-brand-200 bg-white text-brand-700 hover:border-brand-300 hover:bg-brand-50",
        className,
      )}
    >
      <Phone aria-hidden className="h-5 w-5" />
      {showNumber ? <span className="tabular">{contact.phoneDisplay}</span> : contact.labels.call}
      {!showNumber && <span className="sr-only"> {contact.phoneDisplay}</span>}
    </a>
  );
}
