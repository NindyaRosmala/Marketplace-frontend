"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function GoogleAnalyticsTracker() {
    const pathname = usePathname();

    useEffect(() => {
        if (typeof window.gtag !== "undefined") {
        window.gtag("config", "G-991W33CC95", { page_path: pathname });
        }
    }, [pathname]);

    return null;
    }
