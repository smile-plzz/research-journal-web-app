"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import type { DownloadAsset } from "@/lib/showcase/schema";
import { buttonClasses } from "@/components/ui/Button";

interface PrimaryProjectActionProps {
  liveUrl?: string;
  downloads: DownloadAsset[];
  repoUrl: string;
}

type DetectedOS = "Windows" | "Android" | "macOS" | "Linux" | null;

function detectOS(): DetectedOS {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "Android";
  if (ua.includes("win")) return "Windows";
  if (ua.includes("mac")) return "macOS";
  if (ua.includes("linux")) return "Linux";
  return null;
}

/**
 * Picks a single primary CTA for a project hero:
 * "Open app" when a live URL exists, otherwise "Download for [your OS]".
 */
export function PrimaryProjectAction({
  liveUrl,
  downloads,
  repoUrl,
}: PrimaryProjectActionProps) {
  const [clientOS, setClientOS] = useState<DetectedOS>(null);

  useEffect(() => {
    setClientOS(detectOS());
  }, []);

  if (liveUrl) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ variant: "primary" })}
        >
          <span>Open app</span>
          <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
        </a>
        {downloads.length > 0 && (
          <a
            href="#how-to-use"
            className={buttonClasses({ variant: "secondary" })}
          >
            <span>Download builds</span>
          </a>
        )}
      </div>
    );
  }

  if (downloads.length > 0) {
    const osKey = clientOS?.toLowerCase();
    const matched =
      (osKey &&
        downloads.find((d) => d.platform.toLowerCase().includes(osKey))) ||
      downloads[0];

    const platformLabel =
      clientOS && matched.platform.toLowerCase().includes(clientOS.toLowerCase())
        ? clientOS
        : matched.platform.charAt(0).toUpperCase() + matched.platform.slice(1);

    return (
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={matched.url}
          className={buttonClasses({ variant: "primary" })}
        >
          <Download className="w-4 h-4" strokeWidth={1.5} />
          <span>Download for {platformLabel}</span>
        </a>
        {downloads.length > 1 && (
          <a
            href="#how-to-use"
            className={buttonClasses({ variant: "ghost" })}
          >
            <span>Other platforms</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses({ variant: "primary" })}
      >
        <span>Explore the code</span>
        <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
      </a>
    </div>
  );
}
