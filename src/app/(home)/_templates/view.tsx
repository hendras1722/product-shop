"use client";

import { useMemo, useState } from "react";
import { useListProduct } from "../_api/products";
import { MultiSelectItem } from "@/components/ui/MultiSelect";
import ProductPage from "../_components/ProductPage";
import NavbarPage from "../_components/Navbar";
import FilterDesktopPage from "../_components/FilterDesktop";
import FilterMobilePage from "../_components/FilterMobile";

export default function HomePage() {
  const [filter, setFilter] = useState<{ q: string, sortBy: string, skip: number, limit: number, category: MultiSelectItem }>({
    q: "",
    sortBy: "",
    skip: 0,
    limit: 10,
    category: {
      label: "Semua",
      value: ""
    }
  });

  const [stock, setStock] = useState<MultiSelectItem>({
    label: "Semua",
    value: ""
  })

  const { data, loading, error } = useListProduct({
    ...filter,
    category: filter.category.value as string
  })

  const getDataList = useMemo(() => {
    if (stock.value) {
      return (data?.products || [])?.filter((item) => {
        return item.availabilityStatus === stock.value
      })
    }

    return data?.products || []
  }, [data, stock])

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setFilter(prevState => ({
      ...prevState,
      [e.target.name]: e.target.value,
      skip: 0
    }));
  }

  return (
    <div className="px-4" style={{ viewTransitionName: 'featured-list' }}>
      <NavbarPage />
      <div className="grid grid-cols-12 gap-6 my-8">
        <FilterDesktopPage stock={stock} setStock={setStock} filter={filter} setFilter={setFilter} />

        <div className="col-span-12 md:col-span-9 flex flex-col">
          <FilterMobilePage filter={filter} setFilter={setFilter} handleSearch={handleSearch} />

          <ProductPage getDataList={getDataList} loading={loading} reset={() => {
            setFilter({ q: "", sortBy: "", skip: 0, limit: 10, category: { label: "", value: "" } })
            setStock({ label: "", value: "" })
          }} page={filter.skip + 1} totalPage={data?.total ?? 0} next={() => setFilter(prevState => ({ ...prevState, skip: prevState.skip + 1 }))} prev={() => setFilter(prevState => ({ ...prevState, skip: prevState.skip - 1 }))} stock={stock} />
        </div>
      </div>
    </div>
  );
}
