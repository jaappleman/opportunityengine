
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { OpportunityProvider } from "@/components/OpportunityProvider";

export const metadata: Metadata = {
  title: "Opportunity Engine | Turn Potential into Momentum",
  description:
    "Discover opportunities, build skills, connect with industry, and turn potential into momentum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#101F35]">
  <OpportunityProvider>
    <Navbar />
    {children}
  </OpportunityProvider>
</body>
    </html>
  );
}
