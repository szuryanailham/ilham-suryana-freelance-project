"use client";

import { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

const COPIED_RESET_MS = 1500;

interface CopyButtonProps {
  value: string;
  label: string;
}

export const CopyButton = ({ value, label }: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), COPIED_RESET_MS);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the value is still selectable.
      setIsCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="p-2 rounded-md text-midnight_text dark:text-white/50 hover:text-primary transition-colors duration-300"
    >
      <Icon
        icon={isCopied ? "mdi:check" : "mdi:content-copy"}
        className="text-lg"
      />
    </button>
  );
};
