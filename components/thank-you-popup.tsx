"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "lucide-react";

interface ThankYouPopupProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function ThankYouPopup({
  open,
  onClose,
  title = "Thank You!",
  message = "Your request has been submitted successfully. We will get back to you shortly.",
}: ThankYouPopupProps) {
  // Close on Escape and lock page scroll while the popup is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  // Rendered through a portal straight into <body>. The Services panels use
  // backdrop-blur, which makes a "fixed" child position itself against the
  // panel instead of the screen (and traps it under the header). The portal
  // avoids that, so the popup is always centred on screen and on top.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="thank-you-title"
        className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        <h2
          id="thank-you-title"
          className="mb-2 text-3xl font-bold text-[#00418d]"
        >
          {title}
        </h2>
        <p className="mb-6 text-gray-600">{message}</p>

        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="rounded-full bg-[#f73e5d] px-10 py-2.5 font-medium text-white transition hover:bg-opacity-90"
        >
          Close
        </button>
      </div>
    </div>,
    document.body
  );
}