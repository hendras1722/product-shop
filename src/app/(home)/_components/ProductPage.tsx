import { Card } from "@/components/ui/card";
import ArrayMap from "@/hooks/arrayMap";
import Image from "next/image";
import type { Product } from "../_type/product";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import LoadingList from "./LoadingList";
import NotFoundList from "./NotFoundList";
import PaginationWithNumber from "@/components/Pagination";
import type { MultiSelectItem } from "@/components/ui/MultiSelect";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProductPage({ getDataList, loading, reset, page, totalPage, next, prev, stock }: { getDataList: Product[], loading: boolean, reset?: () => void, page: number, totalPage: number, next: () => void, prev: () => void, stock: MultiSelectItem }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return (
    <>
      <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4">
        {loading && <LoadingList />}
        {!loading && getDataList.length === 0 && <NotFoundList reset={reset} />}
        {
          !loading && getDataList.length > 0 && (
            <ArrayMap
              of={getDataList}
              render={(item) => (
                <Link key={item.id + item.title} href={`/${item.id}`}>
                  <Card className="overflow-visible shadow-none border-none p-4 hover:shadow-lg transition-shadow duration-300 ease-in-out gap-3">
                    <div className="-mx-4 overflow-hidden relative">
                      <Image src={item.thumbnail} alt="" width={3540} height={2360} className="w-full h-[300px]" />
                      <div className={cn("absolute right-0 top-2 bg-primary text-white px-2 py-1 rounded-tl-lg rounded-bl-lg text-[10px] font-semibold", {
                        "bg-green-500": item.availabilityStatus === "In Stock",
                        "bg-red-500": item.availabilityStatus === "Out of Stock",
                        "bg-yellow-500": item.availabilityStatus === "Low Stock",
                      })}>{item.availabilityStatus === 'In Stock' ? 'Tersedia' : item.availabilityStatus === 'Out of Stock' ? 'Habis' : 'Hampir Habis'}</div>
                    </div>

                    <h2 className="font-semibold text-black text-xl line-clamp-1">{item.title}</h2>
                    <p className="text-slate-800 line-clamp-2">{item.description}</p>
                    <div>
                      <Badge variant="outline">{item.category}</Badge>
                    </div>
                  </Card>
                </Link>
              )}
            />
          )
        }
      </div>
      <div className="flex justify-center">
        <div className="mt-4 w-[50%]">
          {
            getDataList.length > 0 && !stock.value && (
              <PaginationWithNumber page={page} totalPage={totalPage} onNext={next} onPrevious={prev} />
            )
          }
        </div>
      </div>
    </>
  );
}