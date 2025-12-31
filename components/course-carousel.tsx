"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface CourseItem {
  name: string
  price: string
  image: string
}

export interface CarouselData {
  title: string
  items: CourseItem[]
  autoplay: boolean
  direction: "left" | "right"
}

interface CourseCarouselProps {
  carouselData: CarouselData
  className?: string
}

export function CourseCarousel({ carouselData, className }: CourseCarouselProps) {
  const { title, items } = carouselData
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  // Early return if no items
  if (!items || items.length === 0) {
    return null
  }

  // Calculate total slides needed for infinite loop
  const totalSlides = items.length
  const startOffset = items.length // Start from middle set

  // Duplicate items for infinite loop (3 sets: before, current, after)
  const duplicatedItems = [...items, ...items, ...items]

  // Initialize state with startOffset
  const [currentIndex, setCurrentIndex] = useState(startOffset)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Calculate items per view based on screen size
  const getItemsPerView = useCallback(() => {
    if (typeof window === "undefined") return 4
    const width = window.innerWidth
    if (width < 640) return 1 // mobile
    if (width < 1024) return 2 // tablet
    return 4 // desktop
  }, [])

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView)

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(getItemsPerView())
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [getItemsPerView])

  // Handle infinite loop reset without visible jump
  useEffect(() => {
    if (items.length === 0 || !trackRef.current) return

    const handleTransitionEnd = () => {
      setIsTransitioning(false)
      
      // Reset position instantly without transition when at boundaries
      if (currentIndex >= startOffset + totalSlides) {
        setIsTransitioning(false)
        // Use setTimeout to ensure transition has fully ended
        setTimeout(() => {
          setCurrentIndex(startOffset)
        }, 50)
      } else if (currentIndex < startOffset) {
        setIsTransitioning(false)
        setTimeout(() => {
          setCurrentIndex(startOffset + totalSlides - 1)
        }, 50)
      }
    }

    const track = trackRef.current
    track.addEventListener('transitionend', handleTransitionEnd)
    
    return () => {
      track.removeEventListener('transitionend', handleTransitionEnd)
    }
  }, [currentIndex, startOffset, totalSlides, items.length])

  // Auto-play functionality - DISABLED
  // useEffect(() => {
  //   if (!autoplay || isPaused || items.length === 0) {
  //     if (intervalRef.current) {
  //       clearInterval(intervalRef.current)
  //       intervalRef.current = null
  //     }
  //     return
  //   }

  //   intervalRef.current = setInterval(() => {
  //     setCurrentIndex((prev) => {
  //       setIsTransitioning(true)
  //       const next = direction === "left" ? prev + 1 : prev - 1
  //       
  //       // Reset to start of middle set when reaching end
  //       if (direction === "left" && next >= startOffset + totalSlides) {
  //         return startOffset
  //       }
  //       if (direction === "right" && next < startOffset) {
  //         return startOffset + totalSlides - 1
  //       }
  //       return next
  //     })
  //   }, 3000) // 3 seconds interval

  //   return () => {
  //     if (intervalRef.current) {
  //       clearInterval(intervalRef.current)
  //     }
  //   }
  // }, [autoplay, isPaused, direction, startOffset, totalSlides, items.length])

  // Handle manual navigation
  const goToSlide = useCallback(
    (index: number) => {
      setIsTransitioning(true)
      setCurrentIndex(index)
    },
    []
  )

  const goToPrevious = useCallback(() => {
    setIsTransitioning(true)
    setCurrentIndex((prev) => {
      const next = prev - 1
      if (next < startOffset) {
        return startOffset + totalSlides - 1
      }
      return next
    })
  }, [startOffset, totalSlides])

  const goToNext = useCallback(() => {
    setIsTransitioning(true)
    setCurrentIndex((prev) => {
      const next = prev + 1
      if (next >= startOffset + totalSlides) {
        return startOffset
      }
      return next
    })
  }, [startOffset, totalSlides])

  // Calculate transform value
  const getTransform = () => {
    const itemWidth = 100 / itemsPerView // Percentage width per item
    const offset = currentIndex * itemWidth
    return `translateX(-${offset}%)`
  }

  // Handle mouse enter/leave for pause - DISABLED (autoplay removed)
  // const handleMouseEnter = () => {
  //   setIsPaused(true)
  // }

  // const handleMouseLeave = () => {
  //   setIsPaused(false)
  // }


  return (
    <div className={cn("w-full space-y-6", className)}>
      {title && (
        <h2 className="text-2xl font-black tracking-tight text-foreground">
          {title}
        </h2>
      )}

      <div
        ref={containerRef}
        className="relative group"
      >
        {/* Navigation Arrows */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-lg hover:bg-background transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-lg hover:bg-background transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          onClick={goToNext}
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        {/* Carousel Container */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="carousel-track flex"
            style={{
              transform: getTransform(),
              transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
            }}
          >
            {duplicatedItems.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className={cn(
                  "flex-shrink-0 px-2",
                  "w-full sm:w-1/2 lg:w-1/4" // Responsive: 1 item mobile, 2 tablet, 4 desktop
                )}
              >
                <div className="glass-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
                  {/* Course Image */}
                  <div className="relative w-full aspect-video bg-muted overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        const target = e.target as HTMLImageElement
                        target.src = `https://via.placeholder.com/800x600/cccccc/666666?text=${encodeURIComponent(item.name)}`
                      }}
                    />
                  </div>

                  {/* Course Info */}
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-lg text-foreground line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-primary font-black text-xl">
                      {item.price} تومان
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator (optional, for better UX) */}
        {items.length > itemsPerView && (
          <div className="flex justify-center gap-2 mt-4">
            {items.map((_, index) => {
              const isActive =
                (currentIndex - startOffset + items.length) % items.length === index
              return (
                <button
                  key={index}
                  onClick={() => goToSlide(startOffset + index)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    isActive
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

