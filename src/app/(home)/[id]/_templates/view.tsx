'use client'

import { useParams } from "next/navigation";
import { useDetailProduct } from "../_api/product";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { Separator } from "@/components/ui/separator";
import ArrayMap from "@/hooks/arrayMap";
import { formatDate } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductDetailSkeleton } from "../_components/Loading";
import { useCartStore } from "@/hooks/useCart";
import { toast } from "sonner";

export default function ViewPage() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [mounted, setMounted] = useState(false);

  const { data, loading, error, execute } = useDetailProduct({ id: id as string });

  const addItem = useCartStore((s) => s.addItem);
  const totalItems = useCartStore((s) => s.items.length);

  useEffect(() => {
    if (mounted) return;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (id) {
      execute();
    }
  }, [id]);

  useEffect(() => {
    if (data) {
      setQuantity(data.minimumOrderQuantity);
    }
  }, [data]);

  const count = useMemo(() => {
    return Math.round((data?.price ?? 0) * ((data?.minimumOrderQuantity ?? 0) * quantity));
  }, [data, quantity]);

  function nameHide(name: string) {
    return name
      .split(" ")
      .map(word => {
        if (word.length <= 2) return word;
        return (
          word[0] +
          "*".repeat(word.length - 2) +
          word[word.length - 1]
        );
      })
      .join(" ");
  }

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
      image: data?.images[0] ?? "",
    }, quantity)
  }

  if (loading) return <ProductDetailSkeleton />

  return (
    <div className="pb-5" style={{ viewTransitionName: 'featured-details' }}>
      <div className="p-5 border-b border-gray-200 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Product Shop</h1>
        <div className="flex gap-2 items-center relative">
          <Icon icon="lucide:shopping-cart" width={28} height={28} />
          {mounted && <div className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 text-[10px] flex items-center justify-center rounded-full">{totalItems}</div>}
        </div>
      </div>
      <div className="lg:px-28 md:px-16 px-4 min-h-screen flex flex-col items-start justify-start md:mt-16 mt-8">
        <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-1 grid-rows-1 gap-6">
          {/* for mobile */}
          <div className="w-full md:col-span-4 col-span-3 lg:hidden">
            {data?.thumbnail && <Image
              src={data?.thumbnail}
              width={500}
              height={500}
              alt="Product"
              className="md:w-[300px] w-full h-full object-cover"
            />
            }
          </div>
          {/* for mobile end */}
          <div className="col-span-1 grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 hidden lg:grid">
            <div className="lg:col-span-3 md:col-span-2">
              {/* for desktop */}
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="relative aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
                  {data?.images[selectedImage] && <Image
                    src={data?.images[selectedImage] ?? ''}
                    width={500}
                    height={500}
                    alt="Product"
                    className="w-full h-full object-cover"
                  />
                  }
                </div>

                <div className="flex gap-2 overflow-x-auto">
                  {data?.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${selectedImage === idx ? 'border-green-500' : 'border-gray-200'
                        }`}
                    >
                      {
                        img && (
                          <Image src={img} width={500} height={500} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                        )
                      }
                    </button>
                  ))}
                </div>
              </div>
              {/* for dekstop */}
            </div>
          </div>
          <div className="w-full col-span-3">
            <h1 className="text-4xl font-bold w-full">{data?.title}</h1>
            <div className="flex gap-2 items-center mt-2">
              <div className=" font-bold">
                Rp.{data?.price}
              </div>
              <div className="flex gap-2 items-center ">
                <Icon icon="fa-solid:star" className="text-yellow-300" width={16} height={16} />
                <span>{data?.rating}</span>
              </div>
            </div>
            <div className="w-full mt-2">
              <Separator className="my-3" />
              <h2 className="border-b-2 px-2 text-center text-secondary pb-2 border-setext-secondary w-fit">Detail Product</h2>
              <Separator />
              <div className="mt-4">
                <p><span className="text-slate-500 font-normal">Min. Pembelian:</span> {data?.minimumOrderQuantity}</p>
                <p className="mt-2 whitespace-pre-line">
                  {data?.description}
                </p>
              </div>
            </div>
            <Separator className="my-3" />
            <div>
              <h2 className="font-bold text-lg mb-2">Pengiriman:</h2>
              <p className="flex gap-2 items-center">
                <Icon icon="lucide:truck" width={16} height={16} /> {data?.shippingInformation}
              </p>
            </div>
            <Separator className="my-3" />
            <div>
              <h2 className="font-bold text-lg mb-2">Review:</h2>
              <ArrayMap
                of={data?.reviews ?? []}
                render={(item, index) => (
                  <div key={`review-${index}`}>
                    <div className="flex flex-col gap-2  rounded-lg p-4 ">
                      <div className="flex gap-2 items-center">
                        {
                          Array.from({ length: 5 }).map((_, idx) => (
                            <Icon key={idx} icon="fa-solid:star" className={item?.rating <= idx ? 'text-gray-300' : 'text-yellow-300'} width={16} height={16} />
                          ))
                        }
                        <p className="text-xs text-gray-500">{formatDate(item.date, 'dd MMM yyyy HH:mm')}</p>
                      </div>
                      <h2 className="font-semibold">{nameHide(item?.reviewerName)}</h2>
                      <p>{item?.comment}</p>
                    </div>
                    <Separator className="my-2 last:mb-0" />
                  </div>
                )}
              />
            </div>
          </div>
          <div className="md:col-span-1 col-span-3 border border-slate-500 p-4 rounded-lg h-fit ">
            <h2 className="font-bold text-lg mb-2">Atur Pembelian</h2>
            <div className="flex gap-2 items-center mt-5">
              {
                data?.images[selectedImage] && (
                  <Image src={data?.images[selectedImage] ?? ''} width={500} height={500} alt="Product" className="w-[50px] h-[50px] object-cover" />
                )
              }
              <div>
                <p>{data?.title}</p>
                <p>Rp.{data?.price}</p>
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
        </div>
      </div>
    </div>
  );
}