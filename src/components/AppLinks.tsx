"use client";

import { useEffect, useState } from "react";
import styles from "./AppLinks.module.css";

type Phone = "ios" | "android";

function detectPhone(): Phone | null {
  const ua = navigator.userAgent;
  const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/iPad|iPhone|iPod/.test(ua) || iPadOs) return "ios";
  if (/Android/i.test(ua)) return "android";
  return null;
}

export function AppLinks({
  appStoreUrl,
  playStoreUrl,
}: {
  appStoreUrl: string;
  playStoreUrl: string;
}) {
  const [phone, setPhone] = useState<Phone | null | undefined>(undefined);

  useEffect(() => {
    setPhone(detectPhone());
  }, []);

  if (!phone) return null;

  return (
    <div className={styles.block}>
      <div className={styles.actions}>
        <a
          className="btn btn-primary"
          href={phone === "ios" ? appStoreUrl : playStoreUrl}
          rel="noopener noreferrer"
        >
          Download app
        </a>
      </div>
    </div>
  );
}
