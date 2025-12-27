"use client";

import { useHttp } from "@/hooks/useHttp";
import { useEffect } from "react";
import type { BaseResponseList } from "@/type/BaseResponse";
import type { Product } from "../_type/product";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export function useListProduct({ q, sortBy, skip, limit, category }: { q: string, sortBy: string, skip: number, limit?: number, category?: string }) {
  const url = new URL(q ? `/products/search` : (category ? `/products/category/${category}` : "/products"), baseUrl);
  url.searchParams.set("limit", limit?.toString() || "10");
  url.searchParams.set("skip", skip.toString());
  url.searchParams.set("order", "desc");
  if (sortBy) {
    url.searchParams.set("sortBy", sortBy);
  }
  if (q) {
    url.searchParams.set("q", q);
  }
  const urlPath = url.toString().replace(baseUrl, "");

  const getListMovie = useHttp<BaseResponseList<Product>>(urlPath, {
    showSuccessToast: false,
    method: "GET",
    key: ["listMovie"],
  });

  useEffect(() => {
    getListMovie.execute();
  }, [getListMovie.execute]);

  return getListMovie;
}
