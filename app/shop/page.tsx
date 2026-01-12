"use client"

import type React from "react"
import Image from "next/image"
import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart } from "lucide-react"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"

const products = [
  // Electronics (20 items)
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 790,
    originalPrice: 1200,
    condition: "Like New",
    category: "electronics",
    brand: "AudioTech",
    image: "/wireless-bluetooth-headphones.jpg",
  },
  {
    id: 2,
    name: "Portable Power Bank 20000mAh",
    price: 420,
    originalPrice: 600,
    condition: "Very Good",
    category: "electronics",
    brand: "PowerMax",
    image: "/portable-power-bank.png",
  },
  {
    id: 3,
    name: "Smart Watch Fitness Tracker",
    price: 890,
    originalPrice: 1500,
    condition: "Excellent",
    category: "electronics",
    brand: "FitPro",
    image: "/smartwatch-fitness-tracker.png",
  },
  {
    id: 4,
    name: "Wireless Computer Mouse",
    price: 250,
    originalPrice: 450,
    condition: "Good",
    category: "electronics",
    brand: "TechGear",
    image: "/wireless-ergonomic-mouse.jpg",
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    price: 950,
    originalPrice: 1400,
    condition: "Like New",
    category: "electronics",
    brand: "GameKeys",
    image: "/rgb-mechanical-keyboard.jpg",
  },
  {
    id: 6,
    name: "Webcam HD 1080p",
    price: 480,
    originalPrice: 750,
    condition: "Very Good",
    category: "electronics",
    brand: "ClearView",
    image: "/hd-webcam-1080p.jpg",
  },
  {
    id: 7,
    name: "Bluetooth Speaker Portable",
    price: 550,
    originalPrice: 850,
    condition: "Excellent",
    category: "electronics",
    brand: "SoundWave",
    image: "/portable-bluetooth-speaker.jpg",
  },
  {
    id: 8,
    name: "External Hard Drive 2TB",
    price: 680,
    originalPrice: 1000,
    condition: "Good",
    category: "electronics",
    brand: "DataSafe",
    image: "/external-hard-drive-2tb.jpg",
  },
  {
    id: 9,
    name: "Wireless Earbuds TWS",
    price: 620,
    originalPrice: 950,
    condition: "Like New",
    category: "electronics",
    brand: "AudioPro",
    image: "/true-wireless-earbuds.jpg",
  },
  {
    id: 10,
    name: "USB Flash Drive 128GB",
    price: 180,
    originalPrice: 320,
    condition: "Excellent",
    category: "electronics",
    brand: "QuickStore",
    image: "/usb-flash-drive-128gb.jpg",
  },
  {
    id: 11,
    name: "LED Desk Lamp Adjustable",
    price: 350,
    originalPrice: 550,
    condition: "Very Good",
    category: "electronics",
    brand: "BrightLight",
    image: "/led-desk-lamp-adjustable.jpg",
  },
  {
    id: 12,
    name: "Laptop Cooling Pad",
    price: 280,
    originalPrice: 450,
    condition: "Good",
    category: "electronics",
    brand: "CoolTech",
    image: "/laptop-cooling-pad.jpg",
  },
  {
    id: 13,
    name: "Phone Holder Car Mount",
    price: 150,
    originalPrice: 280,
    condition: "Like New",
    category: "electronics",
    brand: "GripFix",
    image: "/car-phone-mount-holder.jpg",
  },
  {
    id: 14,
    name: "Digital Alarm Clock",
    price: 220,
    originalPrice: 380,
    condition: "Excellent",
    category: "electronics",
    brand: "TimeKeeper",
    image: "/digital-alarm-clock-led.jpg",
  },
  {
    id: 15,
    name: "Cable Organizer Set",
    price: 120,
    originalPrice: 200,
    condition: "Very Good",
    category: "electronics",
    brand: "CableNeat",
    image: "/cable-organizer-management-set.jpg",
  },
  {
    id: 16,
    name: "Tablet Stand Adjustable",
    price: 240,
    originalPrice: 400,
    condition: "Good",
    category: "electronics",
    brand: "TabHold",
    image: "/adjustable-tablet-stand.jpg",
  },
  {
    id: 17,
    name: "Ring Light for Video",
    price: 450,
    originalPrice: 700,
    condition: "Like New",
    category: "electronics",
    brand: "StudioGlow",
    image: "/led-ring-light-photography.jpg",
  },
  {
    id: 18,
    name: "Screen Protector Tempered Glass",
    price: 180,
    originalPrice: 150,
    condition: "Excellent",
    category: "electronics",
    brand: "ShieldMax",
    image: "/tempered-glass-screen-protector.jpg",
  },
  {
    id: 19,
    name: "Wireless Charging Pad",
    price: 320,
    originalPrice: 500,
    condition: "Very Good",
    category: "electronics",
    brand: "ChargeFast",
    image: "/wireless-charging-pad.jpg",
  },
  {
    id: 20,
    name: "Noise Cancelling Headphones",
    price: 1150,
    originalPrice: 1800,
    condition: "Like New",
    category: "electronics",
    brand: "QuietZone",
    image: "/noise-cancelling-headphones.jpg",
  },

  // Stationery & Office Supplies (20 items)
  {
    id: 21,
    name: "Premium Leather Notebook Set",
    price: 450,
    originalPrice: 650,
    condition: "Excellent",
    category: "stationery",
    brand: "Moleskine",
    image: "/premium-leather-bound-notebook-with-pen.jpg",
  },
  {
    id: 22,
    name: "Executive Pen Collection",
    price: 550,
    originalPrice: 850,
    condition: "Good",
    category: "stationery",
    brand: "Parker",
    image: "/executive-fountain-pen-set-in-case.jpg",
  },
  {
    id: 23,
    name: "Ballpoint Pens Pack of 12",
    price: 150,
    originalPrice: 250,
    condition: "Like New",
    category: "stationery",
    brand: "PenMaster",
    image: "/ballpoint-pens-assorted-colors.jpg",
  },
  {
    id: 24,
    name: "Pencil Set with Eraser",
    price: 100,
    originalPrice: 180,
    condition: "Excellent",
    category: "stationery",
    brand: "WriteWell",
    image: "/wooden-pencils-with-erasers.jpg",
  },
  {
    id: 25,
    name: "A4 Copy Paper Ream",
    price: 180,
    originalPrice: 280,
    condition: "Very Good",
    category: "stationery",
    brand: "PaperPro",
    image: "/a4-white-copy-paper-ream.jpg",
  },
  {
    id: 26,
    name: "Sticky Notes Multi-Pack",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "stationery",
    brand: "StickIt",
    image: "/colorful-sticky-notes-pack.jpg",
  },
  {
    id: 27,
    name: "Desk Organizer Wooden",
    price: 380,
    originalPrice: 580,
    condition: "Like New",
    category: "stationery",
    brand: "OfficePro",
    image: "/wooden-desk-organizer.jpg",
  },
  {
    id: 28,
    name: "Stapler Heavy Duty",
    price: 220,
    originalPrice: 350,
    condition: "Excellent",
    category: "stationery",
    brand: "StapleFast",
    image: "/heavy-duty-metal-stapler.jpg",
  },
  {
    id: 29,
    name: "Paper Clips Box 500pcs",
    price: 160,
    originalPrice: 120,
    condition: "Very Good",
    category: "stationery",
    brand: "ClipIt",
    image: "/box-of-paper-clips.jpg",
  },
  {
    id: 30,
    name: "Highlighter Markers Set",
    price: 140,
    originalPrice: 220,
    condition: "Good",
    category: "stationery",
    brand: "BrightMark",
    image: "/colorful-highlighter-markers.jpg",
  },
  {
    id: 31,
    name: "Filing Folders Set of 10",
    price: 160,
    originalPrice: 280,
    condition: "Like New",
    category: "stationery",
    brand: "FileOrg",
    image: "/colored-filing-folders.jpg",
  },
  {
    id: 32,
    name: "Calculator Scientific",
    price: 320,
    originalPrice: 500,
    condition: "Excellent",
    category: "stationery",
    brand: "MathPro",
    image: "/scientific-calculator.jpg",
  },
  {
    id: 33,
    name: "Correction Tape Pack",
    price: 180,
    originalPrice: 150,
    condition: "Very Good",
    category: "stationery",
    brand: "CorrectIt",
    image: "/correction-tape-dispenser.jpg",
  },
  {
    id: 34,
    name: "Ruler Stainless Steel",
    price: 190,
    originalPrice: 160,
    condition: "Good",
    category: "stationery",
    brand: "Measure",
    image: "/stainless-steel-ruler.jpg",
  },
  {
    id: 35,
    name: "Binder Clips Assorted",
    price: 100,
    originalPrice: 180,
    condition: "Like New",
    category: "stationery",
    brand: "HoldFast",
    image: "/assorted-size-binder-clips.jpg",
  },
  {
    id: 36,
    name: "Whiteboard Markers Set",
    price: 180,
    originalPrice: 300,
    condition: "Excellent",
    category: "stationery",
    brand: "BoardWrite",
    image: "/whiteboard-markers-colors.jpg",
  },
  {
    id: 37,
    name: "Notebook Spiral A5",
    price: 180,
    originalPrice: 140,
    condition: "Very Good",
    category: "stationery",
    brand: "NotePad",
    image: "/spiral-bound-notebook.jpg",
  },
  {
    id: 38,
    name: "Envelope Pack 50pcs",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "stationery",
    brand: "MailPro",
    image: "/white-envelopes-pack.jpg",
  },
  {
    id: 39,
    name: "Scissors Professional",
    price: 150,
    originalPrice: 250,
    condition: "Like New",
    category: "stationery",
    brand: "CutPro",
    image: "/professional-scissors.jpg",
  },
  {
    id: 40,
    name: "Tape Dispenser Desktop",
    price: 110,
    originalPrice: 180,
    condition: "Excellent",
    category: "stationery",
    brand: "TapeFix",
    image: "/desktop-tape-dispenser.jpg",
  },

  // Apparel & Clothing (20 items)
  {
    id: 41,
    name: "Cotton Casual Shirt",
    price: 350,
    originalPrice: 550,
    condition: "Like New",
    category: "apparel",
    brand: "Urban Threads",
    image: "/casual-cotton-button-up-shirt.jpg",
  },
  {
    id: 42,
    name: "Denim Jacket",
    price: 680,
    originalPrice: 950,
    condition: "Excellent",
    category: "apparel",
    brand: "Denim Co",
    image: "/classic-blue-denim-jacket.jpg",
  },
  {
    id: 43,
    name: "Cotton T-Shirt Plain",
    price: 180,
    originalPrice: 300,
    condition: "Very Good",
    category: "apparel",
    brand: "BasicWear",
    image: "/plain-cotton-t-shirt.jpg",
  },
  {
    id: 44,
    name: "Polo Shirt Striped",
    price: 320,
    originalPrice: 500,
    condition: "Good",
    category: "apparel",
    brand: "SportStyle",
    image: "/striped-polo-shirt.jpg",
  },
  {
    id: 45,
    name: "Formal Dress Shirt",
    price: 450,
    originalPrice: 700,
    condition: "Like New",
    category: "apparel",
    brand: "Executive",
    image: "/white-formal-dress-shirt.jpg",
  },
  {
    id: 46,
    name: "Chino Pants Slim Fit",
    price: 520,
    originalPrice: 800,
    condition: "Excellent",
    category: "apparel",
    brand: "FitWear",
    image: "/slim-fit-chino-pants.jpg",
  },
  {
    id: 47,
    name: "Cotton Shorts Casual",
    price: 280,
    originalPrice: 450,
    condition: "Very Good",
    category: "apparel",
    brand: "Summer",
    image: "/casual-cotton-shorts.jpg",
  },
  {
    id: 48,
    name: "Hoodie Pullover",
    price: 420,
    originalPrice: 650,
    condition: "Good",
    category: "apparel",
    brand: "CozyWear",
    image: "/pullover-hoodie-sweatshirt.jpg",
  },
  {
    id: 49,
    name: "Athletic Track Pants",
    price: 380,
    originalPrice: 600,
    condition: "Like New",
    category: "apparel",
    brand: "ActiveFit",
    image: "/athletic-track-pants.jpg",
  },
  {
    id: 50,
    name: "Cardigan Sweater",
    price: 480,
    originalPrice: 750,
    condition: "Excellent",
    category: "apparel",
    brand: "KnitStyle",
    image: "/button-cardigan-sweater.jpg",
  },
  {
    id: 51,
    name: "Baseball Cap Cotton",
    price: 150,
    originalPrice: 250,
    condition: "Very Good",
    category: "apparel",
    brand: "CapStyle",
    image: "/cotton-baseball-cap.jpg",
  },
  {
    id: 52,
    name: "Cotton Socks Pack of 5",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "apparel",
    brand: "SockFit",
    image: "/cotton-socks-pack.jpg",
  },
  {
    id: 53,
    name: "Leather Belt Classic",
    price: 350,
    originalPrice: 550,
    condition: "Like New",
    category: "apparel",
    brand: "BeltPro",
    image: "/classic-leather-belt.jpg",
  },
  {
    id: 54,
    name: "Scarf Wool Blend",
    price: 280,
    originalPrice: 450,
    condition: "Excellent",
    category: "apparel",
    brand: "WarmWrap",
    image: "/wool-blend-scarf.jpg",
  },
  {
    id: 55,
    name: "Gloves Winter Knit",
    price: 180,
    originalPrice: 300,
    condition: "Very Good",
    category: "apparel",
    brand: "WarmHands",
    image: "/knit-winter-gloves.jpg",
  },
  {
    id: 56,
    name: "Beanie Hat Knitted",
    price: 140,
    originalPrice: 240,
    condition: "Good",
    category: "apparel",
    brand: "HeadWarm",
    image: "/knitted-beanie-hat.jpg",
  },
  {
    id: 57,
    name: "Tank Top Athletic",
    price: 160,
    originalPrice: 280,
    condition: "Like New",
    category: "apparel",
    brand: "GymWear",
    image: "/athletic-tank-top.jpg",
  },
  {
    id: 58,
    name: "Pajama Set Cotton",
    price: 380,
    originalPrice: 600,
    condition: "Excellent",
    category: "apparel",
    brand: "SleepWell",
    image: "/cotton-pajama-set.jpg",
  },
  {
    id: 59,
    name: "Rain Jacket Windproof",
    price: 550,
    originalPrice: 850,
    condition: "Very Good",
    category: "apparel",
    brand: "WeatherPro",
    image: "/windproof-rain-jacket.jpg",
  },
  {
    id: 60,
    name: "Zip-Up Sweatshirt",
    price: 420,
    originalPrice: 650,
    condition: "Good",
    category: "apparel",
    brand: "ComfortWear",
    image: "/zip-up-sweatshirt.jpg",
  },

  // Electronic Components (15 items)
  {
    id: 61,
    name: "USB-C Hub Adapter",
    price: 290,
    originalPrice: 450,
    condition: "Good",
    category: "components",
    brand: "TechConnect",
    image: "/multi-port-usb-c-hub-adapter.jpg",
  },
  {
    id: 62,
    name: "HDMI Cable 4K Premium",
    price: 180,
    originalPrice: 320,
    condition: "Like New",
    category: "components",
    brand: "CableMax",
    image: "/high-quality-hdmi-cable.jpg",
  },
  {
    id: 63,
    name: "USB Cable Type-C",
    price: 120,
    originalPrice: 200,
    condition: "Excellent",
    category: "components",
    brand: "FastCharge",
    image: "/usb-type-c-cable.jpg",
  },
  {
    id: 64,
    name: "Audio Jack Splitter",
    price: 180,
    originalPrice: 150,
    condition: "Very Good",
    category: "components",
    brand: "SoundSplit",
    image: "/audio-jack-splitter-adapter.jpg",
  },
  {
    id: 65,
    name: "Ethernet Cable Cat6",
    price: 150,
    originalPrice: 250,
    condition: "Good",
    category: "components",
    brand: "NetConnect",
    image: "/ethernet-cable-cat6.jpg",
  },
  {
    id: 66,
    name: "AUX Audio Cable",
    price: 110,
    originalPrice: 180,
    condition: "Like New",
    category: "components",
    brand: "AudioLink",
    image: "/audio-aux-cable.jpg",
  },
  {
    id: 67,
    name: "VGA to HDMI Adapter",
    price: 160,
    originalPrice: 250,
    condition: "Excellent",
    category: "components",
    brand: "DisplayLink",
    image: "/vga-to-hdmi-adapter.jpg",
  },
  {
    id: 68,
    name: "DisplayPort Cable",
    price: 190,
    originalPrice: 300,
    condition: "Very Good",
    category: "components",
    brand: "ScreenConnect",
    image: "/displayport-cable.jpg",
  },
  {
    id: 69,
    name: "SD Card Reader USB",
    price: 140,
    originalPrice: 220,
    condition: "Good",
    category: "components",
    brand: "DataRead",
    image: "/usb-sd-card-reader.jpg",
  },
  {
    id: 70,
    name: "Cable Ties Pack 100",
    price: 110,
    originalPrice: 160,
    condition: "Like New",
    category: "components",
    brand: "BundlePro",
    image: "/cable-ties-pack.jpg",
  },
  {
    id: 71,
    name: "LED Strip Lights RGB",
    price: 350,
    originalPrice: 550,
    condition: "Excellent",
    category: "components",
    brand: "LightUp",
    image: "/rgb-led-strip-lights.jpg",
  },
  {
    id: 72,
    name: "Power Strip Surge Protector",
    price: 280,
    originalPrice: 450,
    condition: "Very Good",
    category: "components",
    brand: "PowerSafe",
    image: "/power-strip-surge-protector.jpg",
  },
  {
    id: 73,
    name: "Battery Pack AA Rechargeable",
    price: 220,
    originalPrice: 350,
    condition: "Good",
    category: "components",
    brand: "PowerCell",
    image: "/rechargeable-aa-batteries.jpg",
  },
  {
    id: 74,
    name: "Fan USB Desk Portable",
    price: 180,
    originalPrice: 280,
    condition: "Like New",
    category: "components",
    brand: "CoolBreeze",
    image: "/usb-desk-fan.jpg",
  },
  {
    id: 75,
    name: "Webcam Privacy Cover",
    price: 110,
    originalPrice: 150,
    condition: "Excellent",
    category: "components",
    brand: "PrivacyShield",
    image: "/webcam-privacy-cover.jpg",
  },
  {
    id: 76,
    name: "Bluetooth Audio Receiver",
    price: 220,
    originalPrice: 380,
    condition: "Excellent",
    category: "components",
    brand: "AudioStream",
    image: "/bluetooth-audio-receiver.jpg",
  },
]

export default function ShopPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const searchParam = searchParams.get("search")

  const { addItem: addToCart } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()

  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoryParam ? [categoryParam] : [])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("newest")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategories([categoryParam])
    } else {
      setSelectedCategories([])
    }
  }, [categoryParam])

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)
      const matchesCondition = selectedConditions.length === 0 || selectedConditions.includes(product.condition)
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesSearch =
        !searchParam ||
        product.name.toLowerCase().includes(searchParam.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchParam.toLowerCase()) ||
        product.category.toLowerCase().includes(searchParam.toLowerCase())

      return matchesCategory && matchesBrand && matchesCondition && matchesPrice && matchesSearch
    })

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "popular":
        break
      case "newest":
      default:
        break
    }

    return filtered
  }, [selectedCategories, selectedBrands, selectedConditions, priceRange, sortBy, searchParam])

  const toggleFilter = (value: string, setFilter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setFilter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]))
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-serif mb-2">
            {selectedCategories.length === 1
              ? `Shop ${selectedCategories[0].charAt(0).toUpperCase() + selectedCategories[0].slice(1)}`
              : "Shop All"}
          </h1>
          <p className="text-muted-foreground">Discover quality pre-owned items</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="md:hidden mb-4">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2 bg-transparent"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              Filters ({selectedCategories.length + selectedBrands.length + selectedConditions.length})
            </Button>
          </div>

          {/* Filters - Desktop */}
          <aside className="hidden md:block w-64 shrink-0">
            <div className="sticky top-24">
              <h3 className="text-lg font-medium mb-4">Filters</h3>

              {/* Category */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Category</h4>
                <div className="space-y-2">
                  {[
                    { label: "Electronics", value: "electronics" },
                    { label: "Stationery", value: "stationery" },
                    { label: "Apparel", value: "apparel" },
                    { label: "Components", value: "components" },
                  ].map(({ label, value }) => (
                    <div key={value} className="flex items-center">
                      <Checkbox
                        id={value}
                        checked={selectedCategories.includes(value)}
                        onCheckedChange={() => toggleFilter(value, setSelectedCategories)}
                      />
                      <Label htmlFor={value} className="ml-2 text-sm cursor-pointer">
                        {label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {[
                    "AudioTech",
                    "Moleskine",
                    "Urban Threads",
                    "TechConnect",
                    "PowerMax",
                    "Parker",
                    "Denim Co",
                    "FitPro",
                    "ClearView",
                    "SoundWave",
                    "DataSafe",
                    "AudioPro",
                    "QuickStore",
                    "BrightLight",
                    "CoolTech",
                    "GripFix",
                    "TimeKeeper",
                    "CableNeat",
                    "TabHold",
                    "StudioGlow",
                    "ShieldMax",
                    "ChargeFast",
                    "QuietZone",
                    "PenMaster",
                    "WriteWell",
                    "PaperPro",
                    "StickIt",
                    "OfficePro",
                    "StapleFast",
                    "ClipIt",
                    "BrightMark",
                    "FileOrg",
                    "MathPro",
                    "CorrectIt",
                    "Measure",
                    "HoldFast",
                    "BoardWrite",
                    "NotePad",
                    "MailPro",
                    "CutPro",
                    "TapeFix",
                    "BasicWear",
                    "SportStyle",
                    "Executive",
                    "FitWear",
                    "Summer",
                    "CozyWear",
                    "ActiveFit",
                    "KnitStyle",
                    "CapStyle",
                    "SockFit",
                    "BeltPro",
                    "WarmWrap",
                    "WarmHands",
                    "HeadWarm",
                    "GymWear",
                    "SleepWell",
                    "WeatherPro",
                    "ComfortWear",
                    "FastCharge",
                    "SoundSplit",
                    "NetConnect",
                    "PowerLink",
                    "VideoLink",
                    "ScreenLink",
                    "AudioConnect",
                    "ExtendUSB",
                    "PowerPlug",
                    "LightStrip",
                    "CoolFan",
                    "BatteryBox",
                    "SwitchPro",
                    "AudioStream",
                  ].map((brand) => (
                    <div key={brand} className="flex items-center">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={() => toggleFilter(brand, setSelectedBrands)}
                      />
                      <Label htmlFor={brand} className="ml-2 text-sm cursor-pointer">
                        {brand}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Condition</h4>
                <div className="space-y-2">
                  {["Like New", "Excellent", "Very Good", "Good"].map((condition) => (
                    <div key={condition} className="flex items-center">
                      <Checkbox
                        id={condition}
                        checked={selectedConditions.includes(condition)}
                        onCheckedChange={() => toggleFilter(condition, setSelectedConditions)}
                      />
                      <Label htmlFor={condition} className="ml-2 text-sm cursor-pointer">
                        {condition}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium mb-3">Price Range</h4>
                <Slider min={0} max={1000} step={5} value={priceRange} onValueChange={setPriceRange} className="mb-2" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filters Drawer */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              {/* Backdrop */}
              <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setMobileFiltersOpen(false)}
              />

              {/* Drawer */}
              <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-background shadow-2xl overflow-y-auto">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium">Filters</h3>
                    <button
                      onClick={() => setMobileFiltersOpen(false)}
                      className="p-2 hover:bg-muted rounded-full transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* Category */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Category</h4>
                    <div className="space-y-2">
                      {[
                        { label: "Electronics", value: "electronics" },
                        { label: "Stationery", value: "stationery" },
                        { label: "Apparel", value: "apparel" },
                        { label: "Components", value: "components" },
                      ].map(({ label, value }) => (
                        <div key={value} className="flex items-center">
                          <Checkbox
                            id={`mobile-${value}`}
                            checked={selectedCategories.includes(value)}
                            onCheckedChange={() => toggleFilter(value, setSelectedCategories)}
                          />
                          <Label htmlFor={`mobile-${value}`} className="ml-2 text-sm cursor-pointer">
                            {label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Brand */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Brand</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {[
                        "AudioTech",
                        "Moleskine",
                        "Urban Threads",
                        "TechConnect",
                        "PowerMax",
                        "Parker",
                        "Denim Co",
                        "FitPro",
                        "ClearView",
                        "SoundWave",
                        "DataSafe",
                        "AudioPro",
                        "QuickStore",
                        "BrightLight",
                        "CoolTech",
                        "GripFix",
                        "TimeKeeper",
                        "CableNeat",
                        "TabHold",
                        "StudioGlow",
                        "ShieldMax",
                        "ChargeFast",
                        "QuietZone",
                        "PenMaster",
                        "WriteWell",
                        "PaperPro",
                        "StickIt",
                        "OfficePro",
                        "StapleFast",
                        "ClipIt",
                        "BrightMark",
                        "FileOrg",
                        "MathPro",
                        "CorrectIt",
                        "Measure",
                        "HoldFast",
                        "BoardWrite",
                        "NotePad",
                        "MailPro",
                        "CutPro",
                        "TapeFix",
                        "BasicWear",
                        "SportStyle",
                        "Executive",
                        "FitWear",
                        "Summer",
                        "CozyWear",
                        "ActiveFit",
                        "KnitStyle",
                        "CapStyle",
                        "SockFit",
                        "BeltPro",
                        "WarmWrap",
                        "WarmHands",
                        "HeadWarm",
                        "GymWear",
                        "SleepWell",
                        "WeatherPro",
                        "ComfortWear",
                        "FastCharge",
                        "SoundSplit",
                        "NetConnect",
                        "PowerLink",
                        "VideoLink",
                        "ScreenLink",
                        "AudioConnect",
                        "ExtendUSB",
                        "PowerPlug",
                        "LightStrip",
                        "CoolFan",
                        "BatteryBox",
                        "SwitchPro",
                        "AudioStream",
                      ].map((brand) => (
                        <div key={brand} className="flex items-center">
                          <Checkbox
                            id={`mobile-${brand}`}
                            checked={selectedBrands.includes(brand)}
                            onCheckedChange={() => toggleFilter(brand, setSelectedBrands)}
                          />
                          <Label htmlFor={`mobile-${brand}`} className="ml-2 text-sm cursor-pointer">
                            {brand}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Condition */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Condition</h4>
                    <div className="space-y-2">
                      {["Like New", "Excellent", "Very Good", "Good"].map((condition) => (
                        <div key={condition} className="flex items-center">
                          <Checkbox
                            id={`mobile-${condition}`}
                            checked={selectedConditions.includes(condition)}
                            onCheckedChange={() => toggleFilter(condition, setSelectedConditions)}
                          />
                          <Label htmlFor={`mobile-${condition}`} className="ml-2 text-sm cursor-pointer">
                            {condition}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Price Range</h4>
                    <Slider
                      min={0}
                      max={1000}
                      step={5}
                      value={priceRange}
                      onValueChange={setPriceRange}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>₹{priceRange[0].toLocaleString()}</span>
                      <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <Button className="w-full" onClick={() => setMobileFiltersOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>

                {/* Mobile Filters - This part is now handled by the dedicated drawer */}
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const inWishlist = isInWishlist(product.id)
                const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

                return (
                  <div
                    key={product.id}
                    className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl bg-card"
                  >
                    {/* Discount Badge */}
                    {discount > 0 && (
                      <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded">
                        {discount}% OFF
                      </div>
                    )}

                    {/* Wishlist Heart */}
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        if (inWishlist) {
                          removeFromWishlist(product.id)
                        } else {
                          addToWishlist({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            condition: product.condition,
                            image: product.image,
                            category: product.category,
                            brand: product.brand,
                          })
                        }
                      }}
                      className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${inWishlist ? "fill-orange-500 text-orange-500" : "text-gray-600"}`}
                      />
                    </button>

                    <Link href={`/product/${product.id}`} className="block">
                      {/* Product Image with Background */}
                      <div className="relative aspect-square p-6 bg-muted rounded-lg">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="p-4 text-card-foreground">
                        {/* Category */}
                        <p className="text-xs uppercase tracking-wider mb-1 text-orange-600 dark:text-orange-400">
                          {product.category}
                        </p>

                        {/* Product Name */}
                        <h3 className="font-semibold text-base mb-1 line-clamp-1">{product.name}</h3>

                        {/* Brand & Condition */}
                        <div className="flex items-center gap-2 mb-3">
                          <p className="text-sm text-muted-foreground">{product.brand}</p>
                          <span className="text-xs text-muted-foreground/50">•</span>
                          <Badge variant="secondary" className="text-xs">
                            {product.condition}
                          </Badge>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-xl font-bold">₹{product.price.toLocaleString()}</span>
                          <span className="text-sm line-through text-muted-foreground/60">
                            ₹{product.originalPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </Link>

                    {/* Add to Cart Button */}
                    <div className="px-4 pb-4">
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            condition: product.condition,
                            image: product.image,
                            reference: `REF${product.id.toString().padStart(5, "0")}`,
                          })
                        }}
                        className="w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
