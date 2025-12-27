import Image from "next/image";
import type { Product } from "../../_type/product";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useCartStore } from "@/hooks/useCart";

export default function Cart({ data, selectedImage }: { data: Product | null, selectedImage: number }) {

  const [quantity, setQuantity] = useState(1);
  const addItem                 = useCartStore((s) => s.addItem);

  const count = useMemo(() => {
    return Math.round((data?.price ?? 0) * ((data?.minimumOrderQuantity ?? 0) * quantity));
  }, [data, quantity]);

  function handleQuantityChange(value: number) {
    setQuantity(value);
  }

  function handleQuantityDecrement() {
    if (quantity <= 1) return;
    setQuantity(quantity - 1);
  }

  function handleQuantityIncrement() {
    setQuantity(quantity + 1);
  }

  function handleAddToCart() {
    toast.success("Success", {
      duration: 1000,
      description: "Product added to cart",
      className: "!text-green-800",
      descriptionClassName: "!text-green-700",
      richColors: true,
    });
    addItem({
      id: data?.id ?? 0,
      title: data?.title ?? "",
      price: data?.price ?? 0,
      min: data?.minimumOrderQuantity ?? 0,
      thumbnail: data?.thumbnail ?? "",
    }, quantity)
  }

  useEffect(() => {
    if (data) {
      setQuantity(data.minimumOrderQuantity);
    }
  }, [data]);
  return (
    <div className="md:col-span-1 col-span-3 bg-white shadow p-4 rounded-lg h-fit ">
      <h2 className="font-bold text-lg mb-2">Atur Pembelian</h2>
      <div className="flex gap-2 items-center mt-5">
        {
          data?.thumbnail && (
            <Image src={data?.thumbnail ?? ''} width={500} height={500} alt="Product" className="w-[50px] h-[50px] object-cover" />
          )
        }
        <div className="flex flex-col gap-2">
          <p className="font-bold">{data?.title}</p>
          <p className="font-semibold">Rp.{data?.price}</p>
        </div>
      </div>
      <Separator className="my-2 flex-none" />
      <div>
        <p>Quantity</p>
        <div className="flex gap-2 items-center">
          <Button disabled={quantity < 1 || (data?.minimumOrderQuantity ?? 0) >= quantity} className="border border-slate-500 p-2 rounded-lg" onClick={() => handleQuantityDecrement()}>-</Button>
          <Input type="number" value={quantity} onChange={(e) => handleQuantityChange(Number(e.target.value))} className="border border-slate-500 p-2 rounded-lg" />
          <Button className="border border-slate-500 p-2 rounded-lg" onClick={() => handleQuantityIncrement()}>+</Button>
        </div>
      </div>
      <Separator className="my-2 flex-none" />
      <div>
        <p className="font-bold">Total</p>
        <p className="font-semibold">Rp.{(count).toLocaleString('id-ID')}</p>
      </div>
      <Button className="w-full mt-5 text-white" onClick={handleAddToCart}>Tambah ke keranjang</Button>
    </div>
  )
}