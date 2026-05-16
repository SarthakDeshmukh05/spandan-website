import type { Metadata } from "next";
import { Poppins, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPANDAN — Empowering Communities Through Action",
  description:
    "SPANDAN is a youth-led social impact initiative conducting educational, technological, environmental, healthcare, and humanitarian activities across schools, NGOs, rural areas, and communities.",
  keywords: [
    "SPANDAN",
    "social impact",
    "youth-led",
    "NGO",
    "education",
    "volunteering",
    "community development",
    "rural outreach",
    "AI workshops",
    "CPR training",
  ],
  openGraph: {
    title: "SPANDAN — Empowering Communities Through Action",
    description:
      "A youth-led social impact initiative transforming lives through education, technology, healthcare, and humanitarian outreach.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
