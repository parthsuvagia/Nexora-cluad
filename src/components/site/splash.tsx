"use client";

import { useEffect } from "react";
import { markSiteReady } from "@/components/ui/motion";

/**
 * The full-screen loader was removed in the v3 redesign to protect LCP.
 * This component now only signals that the page is ready, so hero entrance
 * animations start immediately on first paint.
 */
export function Splash() {
  useEffect(() => {
    markSiteReady();
  }, []);
  return null;
}
