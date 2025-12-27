import type { CartItem } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";

export default function Payment({ itemCart }: { itemCart: CartItem[] }) {

  const total = useMemo(() => {
    return itemCart.reduce((total, item) => total + (item.min * item.price * item.quantity), 0);
  }, [itemCart]);
  return (
    <div className="px-6 bg-white p-4 mt-4">
      <h2 className="font-bold text-lg mb-2">Pembayaran</h2>
      <div className="flex justify-between items-center">
        <p>
          Total
        </p>
        <p>
          Rp.{Math.round(total).toLocaleString('id-ID')}
        </p>
      </div>
      <Button className="w-full mt-4 text-white">Pembayaran</Button>
    </div>
  )
}