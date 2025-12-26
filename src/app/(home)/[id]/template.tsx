"use client";

interface DetailLayoutProps {
  children?: React.ReactNode;
}

export default function DetailLayout({ children }: DetailLayoutProps) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
