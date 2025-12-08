"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface BeforeAfterImage {
  before: string
  after: string
  title: string
  location: string
}

interface BeforeAfterGalleryProps {
  images: BeforeAfterImage[]
  serviceName: string
}

export function BeforeAfterGallery({ images, serviceName }: BeforeAfterGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
    setSliderPosition(50)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    setSliderPosition(50)
  }

  const currentImage = images[currentIndex]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Results from San Antonio Customers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See the transformative results of our professional {serviceName} service
          </p>
        </div>

        <Card className="max-w-4xl mx-auto overflow-hidden">
          <div className="relative aspect-video">
            {/* Before Image */}
            <Image
              src={currentImage.before || "/placeholder.svg"}
              alt={`Before ${serviceName} - ${currentImage.location} San Antonio`}
              fill
              className="object-cover"
              priority
            />

            {/* After Image with Clip Path */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
              <Image
                src={currentImage.after || "/placeholder.svg"}
                alt={`After ${serviceName} - ${currentImage.location} San Antonio`}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Slider Control */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-primary cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
              onMouseDown={(e) => {
                const handleMouseMove = (moveEvent: MouseEvent) => {
                  const rect = e.currentTarget.parentElement!.getBoundingClientRect()
                  const x = moveEvent.clientX - rect.left
                  const percentage = (x / rect.width) * 100
                  setSliderPosition(Math.min(Math.max(percentage, 0), 100))
                }

                const handleMouseUp = () => {
                  document.removeEventListener("mousemove", handleMouseMove)
                  document.removeEventListener("mouseup", handleMouseUp)
                }

                document.addEventListener("mousemove", handleMouseMove)
                document.addEventListener("mouseup", handleMouseUp)
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <ChevronLeft className="w-5 h-5 text-primary-foreground -mr-2" />
                <ChevronRight className="w-5 h-5 text-primary-foreground -ml-2" />
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-sm font-medium">
              Before
            </div>
            <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded text-sm font-medium">
              After
            </div>
          </div>

          <div className="p-6 bg-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{currentImage.title}</h3>
                <p className="text-sm text-muted-foreground">{currentImage.location}, San Antonio</p>
              </div>
              <div className="text-sm text-muted-foreground">
                {currentIndex + 1} / {images.length}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={prevImage} disabled={images.length <= 1}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <Button variant="outline" size="sm" onClick={nextImage} disabled={images.length <= 1}>
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
