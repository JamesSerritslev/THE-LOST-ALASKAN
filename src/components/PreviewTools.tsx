"use client";

import {VisualEditing} from "next-sanity/visual-editing";
import {usePathname} from "next/navigation";
import {DisableDraftMode} from "./DisableDraftMode";

export function PreviewTools() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;

  return (
    <>
      <DisableDraftMode />
      <VisualEditing />
    </>
  );
}
