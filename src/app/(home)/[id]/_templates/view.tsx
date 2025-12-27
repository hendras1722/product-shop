'use client'

import { useParams } from "next/navigation";
import { useDetailProduct } from "../_api/product";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ProductDetailSkeleton } from "../_components/Loading";
import { useListProduct } from "../../_api/products";
import ProductPage from "../../_components/ProductPage";
import { useHead } from "use-react-utilities";
import ImageProduct from "./ImageProduct";
import DetailProduct from "../_components/DetailProduct";
import Cart from "../_components/Cart";

export default function ViewPage() {
  const { id }                            = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [mounted, setMounted]             = useState(false);
  const [filter, setFilter]               = useState<{ q: string, sortBy: string, skip: number, limit: number }>({
    q: "",
    sortBy: "",
    skip: 0,
    limit: 10,
  });

  const { data, loading, execute }                     = useDetailProduct({ id: id as string });
  const { data: relatedData, loading: relatedLoading } = useListProduct({
    category: data?.category,
    skip: filter.skip,
    limit: filter.limit,
    q: filter.q,
    sortBy: filter.sortBy,
  });

  useEffect(() => {
    if (mounted) return;
    setMounted(true);
  }, []);

  useHead({
    title: 'Book Shop',
    titleTemplate: (title) => data?.title + ' | ' + title,
  })

  useEffect(() => {
    if (id) {
      execute();
    }
  }, [id]);


  if (loading) return <ProductDetailSkeleton />

  return (
    <div className="pb-5" style={{ viewTransitionName: 'featured-details' }}>

      <div className="lg:px-28 md:px-16 px-4 min-h-screen flex flex-col items-start justify-start md:mt-16 mt-8">
        <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-1 grid-rows-1 gap-6">
          <ImageProduct data={data} selectedImage={selectedImage} setSelectedImage={setSelectedImage} isMobile={true} />
          <div className="col-span-1 grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 hidden lg:grid">
            <ImageProduct data={data} selectedImage={selectedImage} setSelectedImage={setSelectedImage} isMobile={false} />
          </div>

          <DetailProduct data={data} />
          <Cart data={data} selectedImage={selectedImage} />
        </div>

        {
          (relatedData?.products || []).length > 0 && (
            <div className="col-span-3  mt-8">
              <h2 className="font-bold text-lg mb-2">Cari product terkait</h2>
              <Separator className="my-2 flex-none" />
              <div className="w-full">
                <ProductPage getDataList={relatedData?.products ?? []} loading={relatedLoading} totalPage={relatedData?.total ?? 0} page={filter.skip + 1} next={() => setFilter(prevState => ({ ...prevState, skip: prevState.skip + 1 }))} prev={() => setFilter(prevState => ({ ...prevState, skip: prevState.skip - 1 }))} reset={() => { }} stock={{ label: "Tersedia", value: "In Stock" }} />
              </div>
              <Button variant="outline" className="w-full bg-primary text-white">Lihat Lainnya</Button>
            </div>
          )
        }
      </div>

    </div>
  );
}