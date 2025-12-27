"use client";

import NavbarPage from "@/app/(home)/_components/Navbar";

interface ListLayoutProps {
  children?: React.ReactNode;
}

export default function ListLayout({ children }: ListLayoutProps) {
  return (
    <div className="bg-slate-50">
      <NavbarPage isCart={false} />
      <div className="min-h-screen">
        {children}
      </div>
    </div>
  );
}
