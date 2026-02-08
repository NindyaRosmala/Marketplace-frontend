"use client";

import "./globals.css";
import { Sidebar } from "@/components/UI/Sidebar";
import { Navbar } from "@/components/UI/Navbar";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/UI/Button";
import { ProductProvider } from "@/context/ProductContext";
import { UserProvider } from "@/context/UserContext";
import { CheckoutProvider } from "@/context/CheckoutContext"; 
import { SearchProvider } from "@/context/SearchContext";
import Script from "next/script"; // import Script untuk GA

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const noLayoutPages = ["/", "/sign-in", "/sign-up"];
  const isNoLayout = noLayoutPages.includes(pathname);

  return (
    <html lang="en">
      <head>
        {/* 1️⃣ Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-991W33CC95"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-991W33CC95', { page_path: window.location.pathname });
          `}
        </Script>
      </head>
      <body className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
        <ProductProvider>
          <UserProvider>
            <CheckoutProvider>
              <SearchProvider> 
                {!isNoLayout && <Sidebar />}
                <div className="flex-1 flex flex-col relative min-w-0">
                  {!isNoLayout && (
                    <>
                      <div className="absolute top-5 left-6 z-50">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => router.back()}
                          className="rounded-full shadow-sm bg-card/80 backdrop-blur hover:bg-muted"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </Button>
                      </div>

                      <div className="absolute top-5 right-6 z-50">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => router.forward()}
                          className="rounded-full shadow-sm bg-card/80 backdrop-blur hover:bg-muted"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </Button>
                      </div>

                      <Navbar />
                    </>
                  )}

                  <main className={`flex-1 overflow-auto ${isNoLayout ? "" : "p-8"}`}>
                    {children}
                  </main>
                </div>
              </SearchProvider>
            </CheckoutProvider>
          </UserProvider>
        </ProductProvider>
      </body>
    </html>
  );
}
