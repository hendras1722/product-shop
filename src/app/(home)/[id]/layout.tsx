import type { Metadata } from "next";
import "@/app/globals.css";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "Detail Product",
  description: "Detail Product",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransition >
      {children}
    </ViewTransition>
  );
}
