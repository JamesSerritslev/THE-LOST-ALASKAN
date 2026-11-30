"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { SiteChrome } from "@/sanity/lib/load";
import { Footer } from "./Footer";
import Header from "./Header";
import MobileBottomNav from "./MobileBottomNav";
import { PageTransition } from "./PageTransition";

export function SiteFrame({
  chrome,
  children,
}: {
  chrome: SiteChrome;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return children;

  return (
    <div className="site-shell">
      <Header {...chrome} />
      <main className="site-main">
        <div className="pt-24 pb-[calc(4rem+env(safe-area-inset-bottom,0px))] md:pb-0">
          <PageTransition>{children}</PageTransition>
        </div>
      </main>
      <Footer {...chrome} />
      <MobileBottomNav {...chrome} />
    </div>
  );
}
