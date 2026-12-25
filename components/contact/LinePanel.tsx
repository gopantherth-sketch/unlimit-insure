"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { contact } from "@/content/contact";
import { lineMessageUrl, type LineHandoff } from "@/lib/contact";
import { qrSvg } from "@/lib/payment/qr";

export interface LinePanelProps extends LineHandoff {
  open: boolean;
  onClose: () => void;
}

/** Computers only (UNL#92): continue on the phone by QR, or copy the message into LINE. */
export function LinePanel({ open, onClose, message, phoneUrl }: LinePanelProps) {
  const copy = contact.desktopPanel;
  const id = useId();
  const box = useRef<HTMLTextAreaElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCopied(false), [open, message]);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard blocked: select the text so Ctrl+C works.
      box.current?.focus();
      box.current?.select();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title={copy.title}>
      <div className="grid gap-6 text-left sm:grid-cols-[auto_1fr]">
        <div className="text-center">
          <span
            className="mx-auto block w-fit rounded-xl border border-navy-100 bg-white p-1"
            dangerouslySetInnerHTML={{ __html: qrSvg(phoneUrl ?? lineMessageUrl(message), 232, "L").replace('role="img"', `role="img" aria-label="${copy.qrLabel}"`) }}
          />
          <p className="mt-2 text-sm font-semibold text-navy-800">{copy.scan}</p>
        </div>
        <div className="flex min-w-0 flex-col">
          <label htmlFor={id} className="text-sm leading-relaxed text-navy-600">
            {copy.orCopy} <span className="whitespace-nowrap font-semibold text-navy-800">{contact.lineId}</span>
          </label>
          <textarea
            id={id}
            ref={box}
            readOnly
            value={message}
            rows={6}
            className="mt-2 w-full flex-1 resize-none rounded-xl border border-navy-200 bg-navy-50/60 p-3 text-sm leading-relaxed text-navy-800"
          />
          <button type="button" onClick={copyMessage} className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-line-600 px-5 font-semibold text-white hover:bg-line-700">
            {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
            <span aria-live="polite">{copied ? copy.copied : copy.copy}</span>
          </button>
        </div>
      </div>
    </Dialog>
  );
}
