import type { Metadata } from "next";
import "../globals.css";
import { ViewTransition } from "react";


export const metadata: Metadata = {
  title: "Checkout",
  description: "Checkout",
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
