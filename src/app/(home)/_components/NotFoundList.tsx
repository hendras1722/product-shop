import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function NotFoundList({ reset }: { reset?: () => void }) {
  return (
    <div className="text-center min-h-[300px] flex flex-col items-center justify-center xl:col-span-3 lg:col-span-2 col-span-1">
      <Image src={'/data_not_found.jpeg'} alt="" width={500} height={800} className="w-[300px] h-[300px]" />
      <div className="text-xl font-semibold text-slate-500">Produk yang kamu cari tidak tersedia</div>
      <div className="text-2xl font-semibold">Coba cari produk lainnya</div>
      {reset && <Button onClick={reset} variant={'default'} className="bg-red-500 text-white mt-5 hover:bg-red-600">Kembali</Button>}
    </div>
  )
}
