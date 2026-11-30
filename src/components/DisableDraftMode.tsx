"use client";

import {useDraftModeEnvironment} from "next-sanity/hooks";

export function DisableDraftMode() {
  const environment = useDraftModeEnvironment();
  if (environment !== "live" && environment !== "unknown") return null;

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed bottom-4 right-4 z-[80] rounded-lg bg-[var(--color-ink)] px-4 py-2 text-sm font-semibold text-[var(--color-cream)]"
    >
      Disable draft mode
    </a>
  );
}
