"use client";
import { useState } from "react";
import { AI_PROMPT } from "../../lib/site";

// Copies a ready-to-paste prompt for Cursor, Claude or Copilot that adds Weglot to any Sanity site.
export default function CopyPrompt() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(AI_PROMPT);
    } catch {
      const t = document.createElement("textarea");
      t.value = AI_PROMPT;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }
  return (
    <button type="button" className="btn btn-g" onClick={copy} aria-live="polite">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </svg>
      {copied ? <span>Copied!</span> : <span>Copy the AI prompt</span>}
    </button>
  );
}
