type WhatsAppIconProps = {
  className?: string;
  size?: number;
  variant?: "brand" | "mono";
};

export default function WhatsAppIcon({
  className,
  size = 20,
  variant = "brand",
}: WhatsAppIconProps) {
  const phonePath =
    "M12.04 2C6.56 2 2.1 6.42 2.1 11.86c0 1.74.46 3.44 1.33 4.94L2 22l5.35-1.4a10.03 10.03 0 0 0 4.69 1.18h.01c5.48 0 9.94-4.42 9.95-9.86C22 6.45 17.54 2 12.04 2Zm0 18.1h-.01a8.3 8.3 0 0 1-4.22-1.15l-.3-.18-3.18.83.85-3.08-.2-.32a8.1 8.1 0 0 1-1.25-4.34c0-4.51 3.73-8.18 8.32-8.18a8.33 8.33 0 0 1 5.88 2.4 8.12 8.12 0 0 1 2.43 5.84c-.01 4.51-3.74 8.18-8.32 8.18Zm4.56-6.13c-.25-.12-1.48-.72-1.7-.8-.23-.08-.4-.12-.56.12-.17.25-.64.8-.78.96-.15.17-.29.18-.54.06-.25-.13-1.05-.38-2-1.22-.74-.65-1.24-1.46-1.38-1.7-.15-.25-.02-.38.11-.5.12-.11.25-.29.38-.43.12-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.33-.76-1.82-.2-.48-.4-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.84-.87 2.05s.89 2.38 1.02 2.55c.12.16 1.75 2.65 4.25 3.72.59.25 1.06.4 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.16-.48-.28Z";

  if (variant === "brand") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="11" fill="#25D366" />
        <path d={phonePath} fill="#ffffff" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={phonePath} />
    </svg>
  );
}
