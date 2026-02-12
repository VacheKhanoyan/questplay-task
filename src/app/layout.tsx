"use client";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./globals.css";
import Header from "../components/games/Header";
import Footer from "../components/games/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <QueryClientProvider client={queryClient}>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8">
              {children}
            </main>
            <Footer />
          </div>
        </QueryClientProvider>
      </body>
    </html>
  );
}
