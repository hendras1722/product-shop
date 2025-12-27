import BaseInput from "@/components/base/Input";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { Separator } from "@/components/ui/separator";
import { Icon } from "@iconify/react";
import { Template } from "use-react-utilities";
import type { Category } from "../_type/category";
import type { MultiSelectItem } from "@/components/ui/MultiSelect";

export default function FilterMobilePage({ filter, setFilter, handleSearch }: { filter: { q: string, sortBy: string, skip: number, limit: number, category: MultiSelectItem }, setFilter: React.Dispatch<React.SetStateAction<{ q: string, sortBy: string, skip: number, limit: number, category: MultiSelectItem }>>, handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <>
      <div className="flex flex-col mb-4 gap-4 items-center md:hidden justify-end">
        <MultiSelect
          searchInput={false}
          url="/api/products/categories"
          transformFetchData={(data) => [{ label: 'Semua', value: '' }, ...data.map((item: Category) => ({ label: item.name, value: item.slug }))]}
          onChange={(value) => setFilter(prevState => ({ ...prevState, category: value as MultiSelectItem }))}
          value={filter.category}
          className="w-full"
        />
      </div>
      <div className="grid place-items-end w-full bg-white px-5 py-2 rounded">
        <BaseInput value={filter.q} onChange={handleSearch} name="q" placeholder="Cari kebutuhanmu..." className="shadow-none bg-white! text-black! ring-primary">
          <Template name="leading">
            <Icon icon="lucide:search" width={20} height={20} />
          </Template>
        </BaseInput>
      </div>
      <div className="-mx-4">
        <Separator className="flex-none my-4" />
      </div>
    </>
  )
}