import ArrayMap from "@/hooks/arrayMap";
import type { CartItem} from "@/hooks/useCart";
import { useCartStore } from "@/hooks/useCart";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Cart({ itemCart }: { itemCart: CartItem[] }) {
  const router         = useRouter()
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem     = useCartStore((s) => s.removeItem);

  const handleQuantity = (item: CartItem, action: 'plus' | 'minus') => {
    if (action === 'plus') {
      updateQuantity(item.id, item.quantity + 1)
    } else {
      updateQuantity(item.id, item.quantity - 1)
    }
  }

  useEffect(() => {
    if (itemCart.length === 0) {
      router.push('/')
    }
  }, [itemCart])
  return (
    <div className="px-6 bg-white p-4 mt-4">
      <h2 className="font-bold text-lg mb-2">Pesanan</h2>
      <ArrayMap
        of={itemCart}
        render={(item) => (
          <div key={item.id} className={cn("flex justify-between items-center", 'border-slate-100 first:border-b last:border-b-0')}>
            <div>
              <p className="flex gap-2 items-center font-semibold">
                {item.title}
              </p>
              <p className="flex gap-2 items-center text-sm mt-2 font-medium">
                Rp.{Math.round(item.min * item.price * item.quantity).toLocaleString('id-ID')}
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <Button variant="outline" className="shadow-none bg-red-500! text-white! border-red-500!" onClick={() => removeItem(item.id)}>Hapus</Button>
              <div className="flex gap-4 items-center flex-row">
                <Button disabled={item.quantity <= item.min} variant="outline" className="shadow-none bg-white! border-primary!" onClick={() => handleQuantity(item, 'minus')}>-</Button>
                <span>{item.quantity}</span>
                <Button variant="outline" className="shadow-none bg-white! border-primary!" onClick={() => handleQuantity(item, 'plus')}>+</Button>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  )
}