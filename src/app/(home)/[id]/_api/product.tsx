"use client";

import { useHttp } from "@/hooks/useHttp";
import type { Product } from "../../_type/product";

export function useDetailProduct({ id }: { id: string }) {
  const getDetailProduct = useHttp<Product>(`/products/${id}`, {
    showSuccessToast: false,
    method: "GET",
    key: ["listMovie"],
  });

  return getDetailProduct;
}
