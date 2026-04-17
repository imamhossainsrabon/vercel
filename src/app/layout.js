import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Conceptual Session Project",
  description: "This project is for only practice purpose",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme=""   
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        <h2 className="bg-amber-400 py-10 text-center text-7xl font-bold text-black mt-30">Footer</h2>
      </body>
    </html>
  );
}
