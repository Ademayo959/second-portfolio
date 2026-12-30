"use client";

import { useState } from "react";
import { FaCheck, FaEnvelope } from "react-icons/fa6";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/20 px-8 text-base text-white transition-colors hover:bg-white/5 max-sm:h-12 max-sm:px-6 max-sm:text-[15px]"
    >
      {copied ? <FaCheck size={13} /> : <FaEnvelope size={13} />}
      {copied ? "Copied!" : "Copy Email"}
    </button>
  );
}
