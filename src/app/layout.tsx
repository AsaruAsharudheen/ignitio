import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: "IGNITIO Marketing Solutions | Igniting Ideas. Accelerating Success.",
  description: "IGNITIO Marketing Solutions provides complete business solutions: Marketing & Branding, Business Development & Consulting, IT Solutions, and Event Planning.",
  keywords: ["Marketing Agency", "IT Solutions", "Business Consulting", "Event Planner", "Ignitio", "Kerala", "Palakkad", "Koppam", "Digital Marketing"],
  icons: {
    icon: "/ignitio-logo.svg",
    shortcut: "/ignitio-logo.svg",
    apple: "/ignitio-logo.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-[#008D9B] selection:text-white">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
