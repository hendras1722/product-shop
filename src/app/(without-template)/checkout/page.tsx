'use client'

import { useCartStore } from "@/hooks/useCart";
import { useMemo } from "react";
import Order from "./_components/order";
import Cart from "./_components/Cart";
import Payment from "./_components/Payment";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);

  const itemCart = useMemo(() => {
    return items
  }, [items])

  return (
    <div className="mt-4">
      <Order />
      <Cart itemCart={itemCart} />
      <Payment itemCart={itemCart} />
    </div>
  );
}