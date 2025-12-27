import type { Metadata } from "next";
import "../globals.css";
import "./_css/home.module.css";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "Products Shop",
  description: "Products Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransition>
      {children}
    </ViewTransition>
  );
}
