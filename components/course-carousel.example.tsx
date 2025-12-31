/**
 * Example usage of CourseCarousel component
 * 
 * This file demonstrates how to use the CourseCarousel component
 * with sample data matching the requirements.
 */

import { CourseCarousel } from "./course-carousel"
import type { CarouselData } from "./course-carousel"

// Example carousel data
const exampleCarouselData: CarouselData = {
  title: "فهرست آموزش ها",
  items: [
    { name: "SLH (ALPHA)", price: "۱,۱۰۰,۰۰۰", image: "/images/alpha.jpg" },
    { name: "SLH (BETA)", price: "۳,۹۰۰,۰۰۰", image: "/images/beta.jpg" },
    { name: "SLH (TETA)", price: "۱,۹۰۰,۰۰۰", image: "/images/teta.jpg" },
    { name: "SLH (OMEGA)", price: "۲,۱۰۰,۰۰۰", image: "/images/omega.jpg" },
    { name: "آموزش جامع مکالمه محور", price: "7,4۰۰,۰۰۰", image: "/images/alpha.jpg" },
    { name: "آموزش فوق تخصصی VIP", price: "۱2,8۰۰,۰۰۰", image: "/images/alpha.jpg" },
  ],
  autoplay: true,
  direction: "left"
}

export function CourseCarouselExample() {
  return (
    <div className="container mx-auto py-8 px-4">
      <CourseCarousel carouselData={exampleCarouselData} />
    </div>
  )
}

