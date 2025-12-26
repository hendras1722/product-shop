import { Separator } from "@/components/ui/separator";

export default function NavbarPage() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Products Shop</h1>
      </div>
      <div className="-mx-4">
        <Separator className="flex-none" />
      </div>
    </div>
  )
}