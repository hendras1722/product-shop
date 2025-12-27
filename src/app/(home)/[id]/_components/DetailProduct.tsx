import { Icon } from "@iconify/react";
import type { Product } from "../../_type/product";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ArrayMap from "@/hooks/arrayMap";
import { formatDate } from "date-fns";

export default function DetailProduct({ data }: { data: Product | null }) {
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
  return (
    <div className="w-full col-span-3 bg-white p-4 rounded-lg shadow">
      <h1 className="text-4xl font-bold w-full">{data?.title}</h1>
      <div className="flex gap-2 items-center mt-2">
        <div className=" font-bold">
          Rp.{data?.price}
        </div>
        <div className="flex gap-2 items-center ">
          <Icon icon="fa-solid:star" className="text-yellow-300" width={16} height={16} />
          <span>{data?.rating}</span>
        </div>
        <div id="category">
          <Badge variant="outline">{data?.category}</Badge>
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
      <div className="text-medium flex flex-col gap-1">
        <h2 className="font-bold text-lg mb-2">Pengiriman:</h2>
        <p className="flex gap-2 items-center">
          <Icon icon="lucide:truck" width={16} height={16} /> {data?.shippingInformation}
        </p>
        <p className="flex gap-2 items-center">
          <Icon icon="lucide:weight" width={16} height={16} /> {data?.weight} gram
        </p>
        <p className="flex gap-2 items-center">
          <Icon icon="lucide:scale" width={16} height={16} /> {data?.dimensions.height} x {data?.dimensions.width} x {data?.dimensions.depth}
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
  );
}