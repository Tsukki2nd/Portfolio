"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="copy-row">
      <button type="button" onClick={copy} className="btn btn-outline btn-lg" aria-label={`Copy email address ${email}`}>
        {email}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15V6a2 2 0 0 1 2-2h9" />
        </svg>
      </button>
      <span className="muted-sm" role="status">
        {copied ? "Copied!" : "Click to copy"}
      </span>
    </div>
  );
}
