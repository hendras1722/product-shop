'use client'

import { useCartStore } from "@/hooks/useCart";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NavbarPage({ isCart = true }: { isCart?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const totalItems            = useCartStore((s) => s.items.length);

  useEffect(() => {
    setMounted(true)
  }, [])
  return (
    <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-primary text-white">
      <Link href="/">
        <h1 className="text-2xl font-bold">Book Shop</h1>
      </Link>
      {isCart && (
        <Link href="/checkout">
          <div className="flex gap-2 items-center relative">
            <Icon icon="lucide:shopping-cart" width={28} height={28} />
            {mounted && <div className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 text-[10px] flex items-center justify-center rounded-full">{totalItems}</div>}
          </div>
        </Link>
      )}
    </div>
  )
}