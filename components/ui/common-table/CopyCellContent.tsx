import { useState } from "react";
import { Tooltip } from "@mui/material";

interface CopyCellContentProps {
  value: string | number | null | undefined;
  valueClassName?: string;
}

export default function CopyCellContent({
  value,
  valueClassName = "text-blue-600",
}: CopyCellContentProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const strValue = String(value ?? "");
    try {
      await navigator.clipboard.writeText(strValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = strValue;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  if (!value || (typeof value === "string" && value.trim() === "")) {
    return <span className={valueClassName}>{value ?? "-"}</span>;
  }

  return (
    <Tooltip title={copied ? "Copied!" : "Click to copy"} arrow>
      <span
        className={`cursor-pointer underline flex items-center gap-1 ${valueClassName}`}
        onClick={handleCopy}
        style={{ userSelect: "all" }}
      >
        {value}
        <i
          className={`ri-file-copy-line text-xs ${copied ? "text-green-500" : ""}`}
        />
      </span>
    </Tooltip>
  );
}
