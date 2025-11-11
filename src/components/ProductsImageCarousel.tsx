import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel"
import { ImageOff } from "lucide-react"

interface ProductImagesCarouselProps {
  images?: string[]
  alt?: string
}

export function ProductImagesCarousel({ images, alt }: ProductImagesCarouselProps) {
  if (!images || images.length === 0) {
    return (
      <div className="w-full h-40 bg-gray-200 rounded-md flex items-center justify-center">
        <div className="flex flex-col items-center text-gray-500">
          <ImageOff className="w-8 h-8 mb-1" />
          <span className="text-sm">Sem imagem cadastrada</span>
        </div>
      </div>
    )
  }

  return (
    <Carousel className="w-full max-w-full">
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={index} className="relative">
            <img
              src={src}
              alt={alt ?? `Imagem ${index + 1}`}
              className="w-full h-40 object-cover rounded-md select-none"
            />
          </CarouselItem>
        ))}
      </CarouselContent>

      {images.length > 1 && (
        <>
          <CarouselPrevious className="left-1 bg-white/70 hover:bg-white" />
          <CarouselNext className="right-1 bg-white/70 hover:bg-white" />
        </>
      )}
    </Carousel>
  )
}
