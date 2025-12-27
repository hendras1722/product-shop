'use client'

import Image from "next/image";
import type { Product } from "../../_type/product";

export default function ImageProduct({ data, selectedImage, setSelectedImage, isMobile }: { data: Product | null, selectedImage: number, setSelectedImage: React.Dispatch<React.SetStateAction<number>>, isMobile: boolean }) {
  return (
    <>
      {/* for mobile */}
      {isMobile && <div className="w-full md:col-span-4 col-span-3 lg:hidden">
        {data?.thumbnail && <Image
          src={data?.thumbnail}
          width={500}
          height={500}
          alt="Product"
          className="md:w-[300px] w-full h-full object-cover"
        />
        }
      </div>}
      {/* for mobile end */}
      {!isMobile &&
        <div className="lg:col-span-3 md:col-span-2">
          {/* for desktop */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="relative aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
              {data?.images[selectedImage] && <Image
                src={data?.images[selectedImage] ?? ''}
                width={500}
                height={500}
                alt="Product"
                className="w-full h-full object-cover"
              />
              }
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {data?.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${selectedImage === idx ? 'border-green-500' : 'border-gray-200'
                    }`}
                >
                  {
                    img && (
                      <Image src={img} width={500} height={500} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    )
                  }
                </button>
              ))}
            </div>
          </div>
          {/* for dekstop */}
        </div>
      }
    </>
  )
}