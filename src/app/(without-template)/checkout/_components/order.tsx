import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export default function Order() {
  return (
    <div className="px-6 bg-white p-4">
      <h2 className="font-bold text-lg mb-2">Pengiriman</h2>
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <Icon icon="lucide:map-pin" width={20} height={20} />
          <p className="text-slate-600">Jl Kutai Barat 7 No. 2 Rt 4 Rw 9, Sumber, Banjarsari, Surakarta</p>
        </div>
        <Button variant="outline" className="shadow-none bg-white! border-primary!">Ubah</Button>
      </div>
    </div>
  )
}