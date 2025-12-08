"use client"

import { useState, useRef, useEffect } from "react"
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
  // Guard against empty or undefined images array
  if (!images || images.length === 0) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Results from San Antonio Customers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the transformative results of our professional {serviceName} service
            </p>
          </div>
          <Card className="max-w-4xl mx-auto p-8">
            <div className="text-center">
              <p className="text-muted-foreground">Before and after images coming soon...</p>
            </div>
          </Card>
        </div>
      </section>
    )
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const isDragging = useRef(false)
  const sliderElementRef = useRef<HTMLElement | null>(null)
  const handleMouseMoveRef = useRef<((e: MouseEvent | TouchEvent) => void) | null>(null)
  const handleMouseUpRef = useRef<(() => void) | null>(null)

  // Ensure currentIndex is clamped to valid range
  const safeCurrentIndex = Math.max(0, Math.min(currentIndex, images.length - 1))

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
    setSliderPosition(50)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    setSliderPosition(50)
  }

  const currentImage = images[safeCurrentIndex]

  // Stable unified mouse/touch event handlers to prevent memory leaks
  const handleMouseMove = useRef((e: MouseEvent | TouchEvent) => {
    const sliderElement = sliderElementRef.current
    if (!sliderElement) return
    
    const parentElement = sliderElement.parentElement
    if (!parentElement) return
    
    const rect = parentElement.getBoundingClientRect()
    let x: number
    
    if ('touches' in e) {
      // Touch event
      x = e.touches[0].clientX - rect.left
    } else {
      // Mouse event
      x = e.clientX - rect.left
    }
    
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.min(Math.max(percentage, 0), 100))
  }).current

  const handleMouseUp = useRef(() => {
    if (handleMouseMoveRef.current && handleMouseUpRef.current) {
      document.removeEventListener("mousemove", handleMouseMoveRef.current)
      document.removeEventListener("mouseup", handleMouseUpRef.current)
      document.removeEventListener("touchmove", handleMouseMoveRef.current)
      document.removeEventListener("touchend", handleMouseUpRef.current)
    }
    isDragging.current = false
    sliderElementRef.current = null
  }).current

  // Store handler references for cleanup
  useEffect(() => {
    handleMouseMoveRef.current = handleMouseMove
    handleMouseUpRef.current = handleMouseUp
  }, [handleMouseMove, handleMouseUp])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (handleMouseMoveRef.current && handleMouseUpRef.current) {
        document.removeEventListener("mousemove", handleMouseMoveRef.current)
        document.removeEventListener("mouseup", handleMouseUpRef.current)
        document.removeEventListener("touchmove", handleMouseMoveRef.current)
        document.removeEventListener("touchend", handleMouseUpRef.current)
      }
    }
  }, [])

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    isDragging.current = true
    
    // Store reference to the slider element for use in mousemove handler
    sliderElementRef.current = e.currentTarget
    
    if (handleMouseMoveRef.current && handleMouseUpRef.current) {
      document.addEventListener("mousemove", handleMouseMoveRef.current)
      document.addEventListener("mouseup", handleMouseUpRef.current)
    }
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault()
    isDragging.current = true
    
    // Store reference to the slider element for use in touchmove handler
    sliderElementRef.current = e.currentTarget
    
    if (handleMouseMoveRef.current && handleMouseUpRef.current) {
      document.addEventListener("touchmove", handleMouseMoveRef.current, { passive: false })
      document.addEventListener("touchend", handleMouseUpRef.current)
    }
  }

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
          <div 
            className="relative aspect-video focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            tabIndex={0}
            role="region"
            aria-label={`Before and after gallery for ${serviceName}. Use left and right arrow keys to navigate between images.`}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault()
                prevImage()
              } else if (e.key === 'ArrowRight') {
                e.preventDefault()
                nextImage()
              }
            }}
          >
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
              className="absolute top-0 bottom-0 w-1 bg-primary cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              style={{ left: `${sliderPosition}%` }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault()
                  setSliderPosition(Math.max(sliderPosition - 5, 0))
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault()
                  setSliderPosition(Math.min(sliderPosition + 5, 100))
                }
              }}
              tabIndex={0}
              role="slider"
              aria-label={`Before and after slider for ${serviceName}`}
              aria-valuenow={sliderPosition}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-orientation="horizontal"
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
