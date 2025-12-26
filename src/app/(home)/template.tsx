"use client";

interface ListLayoutProps {
  children?: React.ReactNode;
}

export default function ListLayout({ children }: ListLayoutProps) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
