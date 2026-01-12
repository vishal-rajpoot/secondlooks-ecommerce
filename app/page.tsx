"use client"

import Link from "next/link"
import { ArrowRight, Shield, ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState, useEffect } from "react"

export default function Home() {
  const [heroSlide, setHeroSlide] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [categorySlide, setCategorySlide] = useState(0)
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    {
      image: "/luxury-accessories-flatlay-with-watches-and-handba.jpg",
      title: "SecondLook Collection",
      subtitle: "Quality pre-owned items at unbeatable prices",
    },
    {
      image: "/wireless-bluetooth-headphones.jpg",
      title: "Premium Electronics",
      subtitle: "Top brands at incredible prices",
    },
    {
      image: "/cotton-casual-shirt.jpg",
      title: "Fashion Finds",
      subtitle: "Style meets affordability",
    },
  ]

  const topPicksProducts = [
    { name: "Smartwatch", price: "₹350", image: "/smartwatch-fitness-tracker.png", id: 3 },
    { name: "Mechanical Keyboard", price: "₹580", image: "/rgb-mechanical-keyboard.jpg", id: 5 },
    { name: "Wireless Mouse", price: "₹320", image: "/wireless-ergonomic-mouse.jpg", id: 4 },
    { name: "HD Webcam", price: "₹420", image: "/hd-webcam-1080p.jpg", id: 6 },
    { name: "Bluetooth Speaker", price: "₹480", image: "/portable-bluetooth-speaker.jpg", id: 7 },
    { name: "External Hard Drive", price: "₹550", image: "/external-hard-drive-2tb.jpg", id: 8 },
    { name: "Wireless Headphones", price: "₹790", image: "/wireless-bluetooth-headphones.jpg", id: 1 },
    { name: "Power Bank", price: "₹420", image: "/portable-power-bank.png", id: 2 },
    { name: "True Wireless Earbuds", price: "₹380", image: "/true-wireless-earbuds.jpg", id: 9 },
    { name: "USB Flash Drive", price: "₹130", image: "/usb-flash-drive-128gb.jpg", id: 10 },
    { name: "LED Desk Lamp", price: "₹260", image: "/led-desk-lamp-adjustable.jpg", id: 11 },
    { name: "Laptop Cooling Pad", price: "₹210", image: "/laptop-cooling-pad.jpg", id: 12 },
  ]

  const categories = [
    { name: "Electronics", image: "/wireless-bluetooth-headphones.jpg", href: "/shop?category=electronics" },
    { name: "Stationery", image: "/leather-notebook-set.jpg", href: "/shop?category=stationery" },
    { name: "Apparel", image: "/cotton-casual-shirt.jpg", href: "/shop?category=apparel" },
    { name: "Components", image: "/usb-c-hub-adapter.jpg", href: "/shop?category=components" },
    { name: "Power Bank", image: "/portable-power-bank.png", href: "/shop?category=electronics" },
    { name: "Keyboard", image: "/rgb-mechanical-keyboard.jpg", href: "/shop?category=electronics" },
    { name: "Mouse", image: "/wireless-ergonomic-mouse.jpg", href: "/shop?category=electronics" },
    { name: "Webcam", image: "/hd-webcam-1080p.jpg", href: "/shop?category=electronics" },
  ]

  const itemsPerSlide = 6
  const totalSlides = Math.ceil(topPicksProducts.length / itemsPerSlide)
  const categoriesPerSlide = 4
  const categoryTotalSlides = Math.ceil(categories.length / categoriesPerSlide)

  const galleryImages = [
    { src: "/hd-webcam-1080p.jpg", alt: "HD Webcam - Electronics" },
    { src: "/true-wireless-earbuds.jpg", alt: "True Wireless Earbuds" },
    { src: "/external-hard-drive-2tb.jpg", alt: "External Hard Drive Storage" },
  ]

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length)
    }, 3000)

    return () => clearInterval(heroInterval)
  }, [heroImages.length])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 2000)

    return () => clearInterval(interval)
  }, [totalSlides])

  useEffect(() => {
    const categoryInterval = setInterval(() => {
      setCategorySlide((prev) => (prev + 1) % categoryTotalSlides)
    }, 2000)

    return () => clearInterval(categoryInterval)
  }, [categoryTotalSlides])

  useEffect(() => {
    if (!isGalleryOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsGalleryOpen(false)
      if (e.key === "ArrowLeft") handlePrevImage()
      if (e.key === "ArrowRight") handleNextImage()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isGalleryOpen, currentImageIndex])

  useEffect(() => {
    if (!isGalleryOpen) return

    const handleScroll = () => {
      setIsGalleryOpen(false)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isGalleryOpen])

  const nextHeroSlide = () => {
    setHeroSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevHeroSlide = () => {
    setHeroSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const nextCategorySlide = () => {
    setCategorySlide((prev) => (prev + 1) % categoryTotalSlides)
  }

  const prevCategorySlide = () => {
    setCategorySlide((prev) => (prev - 1 + categoryTotalSlides) % categoryTotalSlides)
  }

  const getCurrentProducts = () => {
    const start = currentSlide * itemsPerSlide
    return topPicksProducts.slice(start, start + itemsPerSlide)
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
  }

  const openGallery = (index: number) => {
    setCurrentImageIndex(index)
    setIsGalleryOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden">
        <div className="relative w-full h-full">
          {heroImages.map((hero, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === heroSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={hero.image || "/placeholder.svg"}
                alt={`Hero ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="relative z-10 container mx-auto px-4 sm:px-6 h-full flex items-center">
                <div className="max-w-xl">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-white">
                    {hero.title}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-white/90 mb-4 sm:mb-6">{hero.subtitle}</p>
                  <Button size="lg" asChild className="bg-white text-black hover:bg-white/90">
                    <Link href="/shop">Shop Now</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hero Navigation Buttons */}
        <Button
          variant="outline"
          size="icon"
          onClick={prevHeroSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={nextHeroSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </Button>

        {/* Hero Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setHeroSlide(index)}
              className={`h-2 rounded-full transition-all ${index === heroSlide ? "w-8 bg-white" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Shop By Category</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevCategorySlide}
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-transparent"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextCategorySlide}
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-transparent"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${categorySlide * 100}%)` }}
          >
            {Array.from({ length: categoryTotalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="min-w-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {categories
                    .slice(slideIndex * categoriesPerSlide, (slideIndex + 1) * categoriesPerSlide)
                    .map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="group relative overflow-hidden rounded-lg"
                      >
                        <div className="aspect-[3/4] relative overflow-hidden">
                          <img
                            src={category.image || "/placeholder.svg"}
                            alt={category.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-semibold text-base sm:text-lg">{category.name}</h3>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-4 sm:mt-6">
            {Array.from({ length: categoryTotalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCategorySlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === categorySlide ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-6 sm:py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Deals of the Day</h2>
            <Button variant="ghost" asChild className="text-sm sm:text-base">
              <Link href="/shop" className="text-primary font-semibold">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              {
                name: "Wireless Headphones",
                price: "₹790",
                originalPrice: "₹1,200",
                image: "/wireless-bluetooth-headphones.jpg",
                discount: "34% OFF",
                id: 1,
              },
              {
                name: "Leather Notebook Set",
                price: "₹450",
                originalPrice: "₹650",
                image: "/leather-notebook-set.jpg",
                discount: "31% OFF",
                id: 21,
              },
              {
                name: "Cotton Casual Shirt",
                price: "₹350",
                originalPrice: "₹550",
                image: "/cotton-casual-shirt.jpg",
                discount: "36% OFF",
                id: 41,
              },
              {
                name: "USB-C Hub Adapter",
                price: "₹290",
                originalPrice: "₹450",
                image: "/usb-c-hub-adapter.jpg",
                discount: "36% OFF",
                id: 56,
              },
              {
                name: "Power Bank 20000mAh",
                price: "₹420",
                originalPrice: "₹650",
                image: "/portable-power-bank.png",
                discount: "35% OFF",
                id: 2,
              },
            ].map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group">
                <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-3/4 relative overflow-hidden bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.discount && (
                      <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-500 text-white font-bold text-xs">
                        {product.discount}
                      </Badge>
                    )}
                  </div>
                  <div className="p-2 sm:p-3">
                    <h3 className="font-medium text-xs sm:text-sm mb-1 sm:mb-2 line-clamp-2 min-h-[32px] sm:min-h-[40px]">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 sm:gap-2 mb-1">
                      <span className="text-base sm:text-lg font-bold">{product.price}</span>
                      <span className="text-xs sm:text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Link href="/shop" className="block relative overflow-hidden rounded-lg group">
          <div className="aspect-[16/9] sm:aspect-[16/6] md:aspect-[16/5] relative">
            <img
              src="/luxury-accessories-flatlay-with-watches-and-handba.jpg"
              alt="Banner"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="text-center text-white">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-4">End of Season Sale</h2>
                <p className="text-sm sm:text-lg md:text-xl mb-4 sm:mb-6">Up to 50% off on all categories</p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 text-sm sm:text-base">
                  Explore Now
                </Button>
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Top Picks For You</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-transparent"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-transparent"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="min-w-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {topPicksProducts
                    .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                    .map((product) => (
                      <Link key={product.id} href={`/product/${product.id}`} className="group">
                        <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-md transition-shadow">
                          <div className="aspect-square relative overflow-hidden bg-muted">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-2 sm:p-3">
                            <h3 className="font-medium text-xs sm:text-sm mb-1 line-clamp-1">{product.name}</h3>
                            <span className="text-sm sm:text-base font-bold">{product.price}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-4 sm:mt-6">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div className="px-4">
              <Shield className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4 text-primary" />
              <h3 className="font-bold text-base sm:text-lg mb-2">Quality Verified</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Every item inspected and tested</p>
            </div>
            <div className="px-4">
              <Shield className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4 text-primary" />
              <h3 className="font-bold text-base sm:text-lg mb-2">Secure Payments</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">100% safe and secure transactions</p>
            </div>
            <div className="px-4">
              <Shield className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4 text-primary" />
              <h3 className="font-bold text-base sm:text-lg mb-2">Easy Returns</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">7-day hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold tracking-wider text-primary uppercase px-4 py-2 bg-primary/10 rounded-full">
                  Our Story
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Quality Meets <span className="text-primary">Affordability</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                SecondLook is your trusted destination for premium pre-owned electronics, stationery, apparel, and
                components. We believe in giving quality products a second chance while making them accessible to
                everyone.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every item in our collection is carefully inspected, authenticated, and graded to ensure you get
                exceptional value. From vintage finds to modern essentials, we curate products that combine quality with
                affordability.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 pt-6 md:pt-8">
                <div className="text-center p-4 md:p-6 bg-card rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-xs md:text-sm text-muted-foreground font-medium">Products Sold</div>
                </div>
                <div className="text-center p-4 md:p-6 bg-card rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
                  <div className="text-xs md:text-sm text-muted-foreground font-medium">Satisfaction Rate</div>
                </div>
                <div className="text-center p-4 md:p-6 bg-card rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5K+</div>
                  <div className="text-xs md:text-sm text-muted-foreground font-medium">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative lg:h-[600px] h-[400px]">
              <div
                onClick={() => openGallery(1)}
                className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-6 opacity-30 cursor-pointer hover:opacity-40 transition-opacity"
              />
              <div
                onClick={() => openGallery(2)}
                className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 cursor-pointer hover:bg-primary/10 transition-colors"
              />
              <img
                src="/brand-story-image.jpg"
                alt="SecondLook Story"
                onClick={() => openGallery(0)}
                className="relative rounded-3xl shadow-2xl w-full h-full object-cover transform -rotate-2 hover:rotate-0 transition-transform duration-500 cursor-pointer"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-xl border max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-semibold">Verified Quality</span>
                </div>
                <p className="text-sm text-muted-foreground">Every product undergoes rigorous quality checks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isGalleryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setIsGalleryOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl shadow-2xl max-w-xs sm:max-w-md md:max-w-2xl w-full animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsGalleryOpen(false)}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white shadow-lg hover:bg-gray-100 z-10"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <div className="relative">
              <img
                src={galleryImages[currentImageIndex].src || "/placeholder.svg"}
                alt={galleryImages[currentImageIndex].alt}
                className="w-full h-auto rounded-t-xl object-cover max-h-[50vh] sm:max-h-[60vh]"
              />

              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>

              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium">
                {currentImageIndex + 1} / {galleryImages.length}
              </div>
            </div>

            <div className="p-3 sm:p-4">
              <p className="text-center text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                {galleryImages[currentImageIndex].alt}
              </p>

              <div className="flex gap-2 justify-center overflow-x-auto pb-2">
                {galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Why Choose SecondLook Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose SecondLook?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-3">Verified Quality</h3>
              <p className="text-sm text-muted-foreground">
                Every product undergoes rigorous quality checks and authenticity verification before listing
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-3">Best Prices</h3>
              <p className="text-sm text-muted-foreground">
                Get premium products at 40-60% off retail prices without compromising on quality
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-3">Sustainable Choice</h3>
              <p className="text-sm text-muted-foreground">
                Reduce waste and environmental impact by choosing pre-owned quality products
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-3">Easy Returns</h3>
              <p className="text-sm text-muted-foreground">
                Not satisfied? Return within 7 days for a full refund, no questions asked
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Collections */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Trending Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/shop?category=electronics" className="group relative overflow-hidden rounded-lg">
            <div className="aspect-[4/5] relative">
              <img
                src="/trending-electronics-banner.jpg"
                alt="Electronics Collection"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-2xl font-bold mb-2">Electronics Hub</h3>
                <p className="text-white/90 text-sm mb-4">Latest gadgets and accessories</p>
                <Button size="sm" className="bg-white text-black hover:bg-white/90">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Link>

          <Link href="/shop?category=apparel" className="group relative overflow-hidden rounded-lg">
            <div className="aspect-[4/5] relative">
              <img
                src="/fashion-accessories-collection.jpg"
                alt="Fashion Collection"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-2xl font-bold mb-2">Fashion Forward</h3>
                <p className="text-white/90 text-sm mb-4">Curated apparel and accessories</p>
                <Button size="sm" className="bg-white text-black hover:bg-white/90">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Link>

          <Link href="/shop?category=stationery" className="group relative overflow-hidden rounded-lg">
            <div className="aspect-[4/5] relative">
              <img
                src="/leather-notebook-set.jpg"
                alt="Stationery Collection"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-2xl font-bold mb-2">Work Essentials</h3>
                <p className="text-white/90 text-sm mb-4">Premium stationery items</p>
                <Button size="sm" className="bg-white text-black hover:bg-white/90">
                  Explore <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500">★★★★★</div>
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Amazing quality! I bought a wireless headphone and it works perfectly. The condition was exactly as
                described. Highly recommend SecondLook!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold text-primary">RK</span>
                </div>
                <div>
                  <div className="font-semibold">Rajesh Kumar</div>
                  <div className="text-sm text-muted-foreground">Verified Buyer</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500">★★★★★</div>
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Great platform for finding quality pre-owned items. The prices are unbeatable and shipping was super
                fast. Will definitely shop again!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold text-primary">PS</span>
                </div>
                <div>
                  <div className="font-semibold">Priya Sharma</div>
                  <div className="text-sm text-muted-foreground">Verified Buyer</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500">★★★★★</div>
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Best place to buy electronics at great prices. The quality verification process gives me confidence.
                Customer service is excellent too!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                  <span className="font-bold text-primary">AM</span>
                </div>
                <div>
                  <div className="font-semibold">Amit Mehta</div>
                  <div className="text-sm text-muted-foreground">Verified Buyer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter for exclusive deals, new arrivals, and special offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="lg" className="whitespace-nowrap">
                Subscribe Now
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to our Privacy Policy and consent to receive updates from SecondLook.
            </p>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Follow Us @SecondLook</h2>
        <p className="text-center text-muted-foreground mb-12">Join our community and share your SecondLook finds</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { image: "/noise-cancelling-headphones.jpg", productId: 20 },
            { image: "/ballpoint-pens-assorted-colors.jpg", productId: 23 },
            { image: "/button-cardigan-sweater.jpg", productId: 50 },
            { image: "/high-quality-hdmi-cable.jpg", productId: 62 },
            { image: "/usb-sd-card-reader.jpg", productId: 69 },
            { image: "/plain-cotton-t-shirt.jpg", productId: 43 },
          ].map((item, index) => (
            <Link
              key={index}
              href={`/product/${item.productId}`}
              className="aspect-square relative overflow-hidden rounded-lg group cursor-pointer"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={`Instagram ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
