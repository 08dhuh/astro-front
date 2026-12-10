import { GlobalTargetProvider } from "@/context/GlobalTargetContext";
import { AladinProvider } from "@/context/AladinContext";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LUMOS",
  description: "Lab for University of Melbourne Observational Simulations: an astronomy undergraduate practical hub",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GlobalTargetProvider>
          <AladinProvider>
            {children}
          </AladinProvider>
        </GlobalTargetProvider>
      </body>
    </html>
  );
}
