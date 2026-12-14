import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { ToastViewport } from "@/components/ui";
import { PortalStateProvider } from "@/context/PortalStateContext";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobMitra — India's Career & Recruitment Portal",
    template: "%s | JobMitra",
  },
  description:
    "Explore verified jobs, fresher openings, top Indian companies, ATS resume tools, and hiring workflows on JobMitra.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <PortalStateProvider>
          {children}
          <ToastViewport />
        </PortalStateProvider>
      </body>
    </html>
  );
}
