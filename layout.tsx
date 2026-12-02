import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Our Story | A Year With Ann", description: "A little vintage memory book of our first year together." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
