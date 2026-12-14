"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CompanyAvatarProps {
  initials: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  imageUrl?: string | null;
  alt?: string;
}

const SIZE_MAP = {
  sm: "h-9 w-9 text-xs rounded-xl",
  md: "h-12 w-12 text-sm rounded-2xl",
  lg: "h-14 w-14 text-base rounded-2xl",
  xl: "h-20 w-20 text-xl rounded-3xl",
};

export function CompanyAvatar({
  initials,
  color = "#2563eb",
  size = "md",
  className,
  imageUrl,
  alt,
}: CompanyAvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = Boolean(imageUrl && failedUrl !== imageUrl);

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden font-heading font-bold text-white shadow-sm",
        SIZE_MAP[size],
        className
      )}
      style={
        showImage
          ? undefined
          : {
              background: `linear-gradient(135deg, ${color}, #0f172a)`,
            }
      }
      aria-hidden={showImage ? undefined : true}
    >
      {showImage && imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={alt ?? initials}
          className="h-full w-full object-cover"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        initials.slice(0, 2).toUpperCase()
      )}
    </div>
  );
}
