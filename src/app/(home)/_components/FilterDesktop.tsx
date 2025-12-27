import type { MultiSelectItem } from "@/components/ui/MultiSelect";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { Separator } from "@/components/ui/separator";
import type { Category } from "../_type/category";

export default function FilterDesktopPage({ stock, setStock, filter, setFilter }: { stock: MultiSelectItem, setStock: React.Dispatch<React.SetStateAction<MultiSelectItem>>, filter: { category: MultiSelectItem, q: string, sortBy: string, skip: number, limit: number }, setFilter: React.Dispatch<React.SetStateAction<{ category: MultiSelectItem, q: string, sortBy: string, skip: number, limit: number }>> }) {
  return (
    <div className="col-span-12 md:col-span-3 hidden md:block ">
      <div className="sticky top-24">
        <h3 className="font-semibold mb-4">Filter</h3>
        <div className="rounded-lg shadow-sm p-4 bg-white">
          <div className="mb-4">
            <div className="mb-2">
              <h3 className="font-semibold">Stock</h3>
            </div>

            <MultiSelect
              searchInput={false}
              items={[
                { label: 'Semua', value: '' },
                { label: 'Tersedia', value: 'In Stock' },
                { label: 'Habis', value: 'Out of Stock' },
                { label: 'Hampir Habis', value: 'Low Stock' }
              ]}
              onChange={(value) => setStock(value as MultiSelectItem)}
              value={stock}
            />
          </div>

          <div className="-mx-4 mb-4 flex">
            <Separator className="flex-none" />
          </div>

          <div className="mb-4">
            <div className="mb-2">
              <h3 className="font-semibold">Category</h3>
            </div>

            <MultiSelect
              searchInput={false}
              url="/api/products/categories"
              transformFetchData={(data) => [{ label: 'Semua', value: '' }, ...data.map((item: Category) => ({ label: item.name, value: item.slug }))]}
              onChange={(value) => setFilter(prevState => ({ ...prevState, category: value as MultiSelectItem }))}
              value={filter.category}
            />
          </div>
        </div>
      </div>
    </div>
  )
}