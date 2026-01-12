"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Heart,
  Shield,
  ArrowLeft,
  Star,
  Minus,
  Plus,
  ArrowRight,
  CheckCircle2,
  ThumbsUp,
  MessageCircle,
  ShoppingCart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import Image from "next/image" // Import Image component
import { useParams } from "next/navigation"

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 790,
    originalPrice: 1200,
    condition: "Like New",
    category: "electronics",
    brand: "AudioTech",
    reference: "Model: BT-500X",
    description:
      "Premium wireless Bluetooth headphones with active noise cancellation. Features 30-hour battery life, comfortable over-ear design, and crystal-clear audio quality.",
    specs: [
      { label: "Brand", value: "AudioTech" },
      { label: "Model", value: "BT-500X" },
      { label: "Battery Life", value: "30 hours" },
    ],
    images: [
      "/wireless-bluetooth-headphones.jpg",
      "/bluetooth-headphones-side-view.jpg",
      "/headphones-with-case.png",
      "/headphones-detail.jpg",
    ],
    sizes: [],
  },
  {
    id: 2,
    name: "Portable Power Bank 20000mAh",
    price: 420,
    originalPrice: 600,
    condition: "Very Good",
    category: "electronics",
    brand: "PowerMax",
    reference: "Capacity: 20000mAh",
    description:
      "High-capacity portable power bank with 20000mAh battery. Features fast charging technology, dual USB outputs, and USB-C input/output.",
    specs: [
      { label: "Brand", value: "PowerMax" },
      { label: "Capacity", value: "20000mAh" },
      { label: "Output", value: "Dual USB, 3A" },
    ],
    images: [
      "/portable-power-bank.png",
      "/power-bank-side-view.jpg",
      "/power-bank-charging.jpg",
      "/power-bank-ports.jpg",
    ],
    sizes: [],
  },
  {
    id: 3,
    name: "Smart Watch Fitness Tracker",
    price: 890,
    originalPrice: 1500,
    condition: "Excellent",
    category: "electronics",
    brand: "FitPro",
    reference: "Model: FP-100",
    description:
      "Advanced smartwatch with fitness tracking, heart rate monitor, sleep tracking, and notification alerts. Water resistant with 7-day battery life.",
    specs: [
      { label: "Brand", value: "FitPro" },
      { label: "Model", value: "FP-100" },
      { label: "Battery Life", value: "7 days" },
    ],
    images: [
      "/smartwatch-fitness-tracker.png",
      "/smartwatch-display.jpg",
      "/smartwatch-on-wrist.png",
      "/smartwatch-detail.png",
    ],
    sizes: [],
  },
  {
    id: 4,
    name: "Wireless Computer Mouse",
    price: 250,
    originalPrice: 450,
    condition: "Good",
    category: "electronics",
    brand: "TechGear",
    reference: "Model: TG-M200",
    description:
      "Ergonomic wireless mouse with adjustable DPI, comfortable grip design, and long battery life. Perfect for office or gaming use.",
    specs: [
      { label: "Brand", value: "TechGear" },
      { label: "Model", value: "TG-M200" },
      { label: "DPI", value: "Adjustable up to 3200" },
    ],
    images: [
      "/wireless-ergonomic-mouse.jpg",
      "/mouse-side-view.jpg",
      "/mouse-buttons-detail.jpg",
      "/mouse-on-mousepad.jpg",
    ],
    sizes: [],
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    price: 950,
    originalPrice: 1400,
    condition: "Like New",
    category: "electronics",
    brand: "GameKeys",
    reference: "Model: GK-RGB",
    description:
      "RGB mechanical gaming keyboard with customizable backlighting, mechanical switches for tactile feedback, and programmable keys.",
    specs: [
      { label: "Brand", value: "GameKeys" },
      { label: "Model", value: "GK-RGB" },
      { label: "Switches", value: "Mechanical" },
    ],
    images: [
      "/rgb-mechanical-keyboard.jpg",
      "/keyboard-backlight.jpg",
      "/keyboard-keys-closeup.jpg",
      "/keyboard-side-profile.jpg",
    ],
    sizes: [],
  },
  {
    id: 6,
    name: "Webcam HD 1080p",
    price: 480,
    originalPrice: 750,
    condition: "Very Good",
    category: "electronics",
    brand: "ClearView",
    reference: "Model: CV-HD1080",
    description:
      "High-definition 1080p webcam perfect for video calls and streaming. Features auto-focus, built-in microphone, and wide-angle lens.",
    specs: [
      { label: "Brand", value: "ClearView" },
      { label: "Resolution", value: "1080p Full HD" },
      { label: "Features", value: "Auto-focus, Built-in mic" },
    ],
    images: ["/hd-webcam-1080p.jpg", "/hd-webcam-1080p.jpg", "/hd-webcam-1080p.jpg", "/hd-webcam-1080p.jpg"],
    sizes: [],
  },
  {
    id: 7,
    name: "Bluetooth Speaker Portable",
    price: 550,
    originalPrice: 850,
    condition: "Excellent",
    category: "electronics",
    brand: "SoundWave",
    reference: "Model: SW-BT200",
    description:
      "Portable Bluetooth speaker with powerful bass, 12-hour battery life, and waterproof design. Perfect for outdoor activities.",
    specs: [
      { label: "Brand", value: "SoundWave" },
      { label: "Battery Life", value: "12 hours" },
      { label: "Features", value: "Waterproof IPX7" },
    ],
    images: [
      "/portable-bluetooth-speaker.jpg",
      "/portable-bluetooth-speaker.jpg",
      "/portable-bluetooth-speaker.jpg",
      "/portable-bluetooth-speaker.jpg",
    ],
    sizes: [],
  },
  {
    id: 8,
    name: "External Hard Drive 2TB",
    price: 680,
    originalPrice: 1000,
    condition: "Good",
    category: "electronics",
    brand: "DataSafe",
    reference: "Capacity: 2TB",
    description:
      "Portable 2TB external hard drive with USB 3.0 connectivity for fast data transfer. Compact design with shock-resistant casing.",
    specs: [
      { label: "Brand", value: "DataSafe" },
      { label: "Capacity", value: "2TB" },
      { label: "Interface", value: "USB 3.0" },
    ],
    images: [
      "/external-hard-drive-2tb.jpg",
      "/external-hard-drive-2tb.jpg",
      "/external-hard-drive-2tb.jpg",
      "/external-hard-drive-2tb.jpg",
    ],
    sizes: [],
  },
  {
    id: 9,
    name: "Wireless Earbuds TWS",
    price: 620,
    originalPrice: 950,
    condition: "Like New",
    category: "electronics",
    brand: "AudioPro",
    reference: "Model: AP-TWS300",
    description:
      "True wireless earbuds with premium sound quality, active noise cancellation, and 24-hour battery life with charging case.",
    specs: [
      { label: "Brand", value: "AudioPro" },
      { label: "Battery Life", value: "6h + 18h case" },
      { label: "Features", value: "ANC, Touch controls" },
    ],
    images: [
      "/true-wireless-earbuds.jpg",
      "/true-wireless-earbuds.jpg",
      "/true-wireless-earbuds.jpg",
      "/true-wireless-earbuds.jpg",
    ],
    sizes: [],
  },
  {
    id: 10,
    name: "USB Flash Drive 128GB",
    price: 180,
    originalPrice: 320,
    condition: "Excellent",
    category: "electronics",
    brand: "QuickStore",
    reference: "Capacity: 128GB",
    description:
      "High-speed 128GB USB 3.0 flash drive with compact design. Perfect for transferring and storing large files quickly.",
    specs: [
      { label: "Brand", value: "QuickStore" },
      { label: "Capacity", value: "128GB" },
      { label: "Speed", value: "USB 3.0" },
    ],
    images: [
      "/usb-flash-drive-128gb.jpg",
      "/usb-flash-drive-128gb.jpg",
      "/usb-flash-drive-128gb.jpg",
      "/usb-flash-drive-128gb.jpg",
    ],
    sizes: [],
  },
  {
    id: 11,
    name: "LED Desk Lamp Adjustable",
    price: 350,
    originalPrice: 550,
    condition: "Very Good",
    category: "electronics",
    brand: "BrightLight",
    reference: "Model: BL-LED100",
    description:
      "Adjustable LED desk lamp with multiple brightness levels and color temperatures. Energy-efficient with flexible arm design.",
    specs: [
      { label: "Brand", value: "BrightLight" },
      { label: "Brightness Levels", value: "5 levels" },
      { label: "Power", value: "10W LED" },
    ],
    images: [
      "/led-desk-lamp-adjustable.jpg",
      "/led-desk-lamp-adjustable.jpg",
      "/led-desk-lamp-adjustable.jpg",
      "/led-desk-lamp-adjustable.jpg",
    ],
    sizes: [],
  },
  {
    id: 12,
    name: "Laptop Cooling Pad",
    price: 280,
    originalPrice: 450,
    condition: "Good",
    category: "electronics",
    brand: "CoolTech",
    reference: "Model: CT-CP5",
    description:
      "Laptop cooling pad with 5 quiet fans, adjustable height, and USB-powered design. Keeps your laptop cool during intensive tasks.",
    specs: [
      { label: "Brand", value: "CoolTech" },
      { label: "Fans", value: "5 fans" },
      { label: "Fits", value: "Up to 17 inch laptops" },
    ],
    images: [
      "/laptop-cooling-pad.jpg",
      "/laptop-cooling-pad.jpg",
      "/laptop-cooling-pad.jpg",
      "/laptop-cooling-pad.jpg",
    ],
    sizes: [],
  },
  {
    id: 13,
    name: "Phone Holder Car Mount",
    price: 150,
    originalPrice: 280,
    condition: "Like New",
    category: "electronics",
    brand: "GripFix",
    reference: "Model: GF-CM10",
    description:
      "Universal car phone mount with secure grip and 360-degree rotation. Compatible with all smartphone sizes and easy installation.",
    specs: [
      { label: "Brand", value: "GripFix" },
      { label: "Rotation", value: "360 degrees" },
      { label: "Compatibility", value: "All smartphones" },
    ],
    images: [
      "/car-phone-mount-holder.jpg",
      "/car-phone-mount-holder.jpg",
      "/car-phone-mount-holder.jpg",
      "/car-phone-mount-holder.jpg",
    ],
    sizes: [],
  },
  {
    id: 14,
    name: "Digital Alarm Clock",
    price: 220,
    originalPrice: 380,
    condition: "Excellent",
    category: "electronics",
    brand: "TimeKeeper",
    reference: "Model: TK-DAC50",
    description:
      "Digital alarm clock with LED display, dual alarms, USB charging port, and adjustable brightness. Features snooze function and battery backup.",
    specs: [
      { label: "Brand", value: "TimeKeeper" },
      { label: "Display", value: "LED" },
      { label: "Features", value: "Dual alarms, USB port" },
    ],
    images: [
      "/digital-alarm-clock-led.jpg",
      "/digital-alarm-clock-led.jpg",
      "/digital-alarm-clock-led.jpg",
      "/digital-alarm-clock-led.jpg",
    ],
    sizes: [],
  },
  {
    id: 15,
    name: "Cable Organizer Set",
    price: 120,
    originalPrice: 200,
    condition: "Very Good",
    category: "electronics",
    brand: "CableNeat",
    reference: "Set of 10 pieces",
    description:
      "Cable management set with clips, ties, and sleeves to organize cables on your desk or entertainment center. Keeps workspace tidy.",
    specs: [
      { label: "Brand", value: "CableNeat" },
      { label: "Pieces", value: "10 pieces" },
      { label: "Material", value: "Silicone & Nylon" },
    ],
    images: [
      "/cable-organizer-management-set.jpg",
      "/cable-organizer-management-set.jpg",
      "/cable-organizer-management-set.jpg",
      "/cable-organizer-management-set.jpg",
    ],
    sizes: [],
  },
  {
    id: 16,
    name: "Tablet Stand Adjustable",
    price: 240,
    originalPrice: 400,
    condition: "Good",
    category: "electronics",
    brand: "TabHold",
    reference: "Model: TH-AS20",
    description:
      "Adjustable tablet stand with multi-angle positioning and sturdy aluminum construction. Compatible with tablets and e-readers 4-13 inches.",
    specs: [
      { label: "Brand", value: "TabHold" },
      { label: "Material", value: "Aluminum" },
      { label: "Compatibility", value: "4-13 inch devices" },
    ],
    images: [
      "/adjustable-tablet-stand.jpg",
      "/adjustable-tablet-stand.jpg",
      "/adjustable-tablet-stand.jpg",
      "/adjustable-tablet-stand.jpg",
    ],
    sizes: [],
  },
  {
    id: 17,
    name: "Ring Light for Video",
    price: 450,
    originalPrice: 700,
    condition: "Like New",
    category: "electronics",
    brand: "StudioGlow",
    reference: "Model: SG-RL18",
    description:
      "18-inch LED ring light with adjustable brightness and color temperature. Perfect for video calls, streaming, and photography.",
    specs: [
      { label: "Brand", value: "StudioGlow" },
      { label: "Size", value: "18 inches" },
      { label: "Features", value: "Dimmable, Color temp adjust" },
    ],
    images: [
      "/led-ring-light-photography.jpg",
      "/led-ring-light-photography.jpg",
      "/led-ring-light-photography.jpg",
      "/led-ring-light-photography.jpg",
    ],
    sizes: [],
  },
  {
    id: 18,
    name: "Screen Protector Tempered Glass",
    price: 80,
    originalPrice: 150,
    condition: "Excellent",
    category: "electronics",
    brand: "ShieldMax",
    reference: "Pack of 2",
    description:
      "9H hardness tempered glass screen protector with anti-scratch and anti-fingerprint coating. Easy installation with alignment tool.",
    specs: [
      { label: "Brand", value: "ShieldMax" },
      { label: "Hardness", value: "9H" },
      { label: "Pack", value: "2 pieces" },
    ],
    images: [
      "/tempered-glass-screen-protector.jpg",
      "/tempered-glass-screen-protector.jpg",
      "/tempered-glass-screen-protector.jpg",
      "/tempered-glass-screen-protector.jpg",
    ],
    sizes: [],
  },
  {
    id: 19,
    name: "Wireless Charging Pad",
    price: 320,
    originalPrice: 500,
    condition: "Very Good",
    category: "electronics",
    brand: "ChargeFast",
    reference: "Model: CF-WC15",
    description:
      "Fast wireless charging pad compatible with all Qi-enabled devices. Features LED indicator and non-slip surface with overcharge protection.",
    specs: [
      { label: "Brand", value: "ChargeFast" },
      { label: "Output", value: "15W Fast Charge" },
      { label: "Compatibility", value: "All Qi devices" },
    ],
    images: [
      "/wireless-charging-pad.jpg",
      "/wireless-charging-pad.jpg",
      "/wireless-charging-pad.jpg",
      "/wireless-charging-pad.jpg",
    ],
    sizes: [],
  },
  {
    id: 20,
    name: "Noise Cancelling Headphones",
    price: 1150,
    originalPrice: 1800,
    condition: "Like New",
    category: "electronics",
    brand: "QuietZone",
    reference: "Model: QZ-NC500",
    description:
      "Premium over-ear headphones with advanced active noise cancellation, 40-hour battery life, and studio-quality sound.",
    specs: [
      { label: "Brand", value: "QuietZone" },
      { label: "Battery Life", value: "40 hours" },
      { label: "Features", value: "ANC, Foldable design" },
    ],
    images: [
      "/noise-cancelling-headphones.jpg",
      "/noise-cancelling-headphones.jpg",
      "/noise-cancelling-headphones.jpg",
      "/noise-cancelling-headphones.jpg",
    ],
    sizes: [],
  },
  {
    id: 21,
    name: "Premium Leather Notebook Set",
    price: 450,
    originalPrice: 650,
    condition: "Excellent",
    category: "stationery",
    brand: "Moleskine",
    reference: "A5 Size with pen",
    description:
      "Elegant leather-bound notebook set with premium paper, elastic closure, and matching pen. Perfect for journaling or professional notes.",
    specs: [
      { label: "Brand", value: "Moleskine" },
      { label: "Size", value: "A5" },
      { label: "Pages", value: "192 pages" },
    ],
    images: [
      "/premium-leather-bound-notebook-with-pen.jpg",
      "/premium-leather-bound-notebook-with-pen.jpg",
      "/premium-leather-bound-notebook-with-pen.jpg",
      "/premium-leather-bound-notebook-with-pen.jpg",
    ],
    sizes: [],
  },
  {
    id: 22,
    name: "Executive Pen Collection",
    price: 550,
    originalPrice: 850,
    condition: "Good",
    category: "stationery",
    brand: "Parker",
    reference: "Set of 3 pens",
    description:
      "Premium executive pen collection featuring fountain pen, ballpoint, and rollerball. Comes in elegant presentation case.",
    specs: [
      { label: "Brand", value: "Parker" },
      { label: "Set", value: "3 pens" },
      { label: "Material", value: "Metal finish" },
    ],
    images: [
      "/executive-fountain-pen-set-in-case.jpg",
      "/executive-fountain-pen-set-in-case.jpg",
      "/executive-fountain-pen-set-in-case.jpg",
      "/executive-fountain-pen-set-in-case.jpg",
    ],
    sizes: [],
  },
  {
    id: 23,
    name: "Ballpoint Pens Pack of 12",
    price: 150,
    originalPrice: 250,
    condition: "Like New",
    category: "stationery",
    brand: "PenMaster",
    reference: "Pack of 12",
    description:
      "High-quality ballpoint pens with smooth ink flow and comfortable grip. Available in assorted colors for all your writing needs.",
    specs: [
      { label: "Brand", value: "PenMaster" },
      { label: "Quantity", value: "12 pens" },
      { label: "Colors", value: "Assorted" },
    ],
    images: [
      "/ballpoint-pens-assorted-colors.jpg",
      "/ballpoint-pens-assorted-colors.jpg",
      "/ballpoint-pens-assorted-colors.jpg",
      "/ballpoint-pens-assorted-colors.jpg",
    ],
    sizes: [],
  },
  {
    id: 24,
    name: "Pencil Set with Eraser",
    price: 100,
    originalPrice: 180,
    condition: "Excellent",
    category: "stationery",
    brand: "WriteWell",
    reference: "Pack of 20",
    description:
      "Classic wooden pencils with attached erasers. Perfect for sketching, writing, and school use. Pre-sharpened and ready to use.",
    specs: [
      { label: "Brand", value: "WriteWell" },
      { label: "Quantity", value: "20 pencils" },
      { label: "Grade", value: "HB #2" },
    ],
    images: [
      "/wooden-pencils-with-erasers.jpg",
      "/wooden-pencils-with-erasers.jpg",
      "/wooden-pencils-with-erasers.jpg",
      "/wooden-pencils-with-erasers.jpg",
    ],
    sizes: [],
  },
  {
    id: 25,
    name: "A4 Copy Paper Ream",
    price: 180,
    originalPrice: 280,
    condition: "Very Good",
    category: "stationery",
    brand: "PaperPro",
    reference: "500 sheets",
    description:
      "High-quality A4 copy paper suitable for all printers and copiers. Bright white finish with smooth texture for professional results.",
    specs: [
      { label: "Brand", value: "PaperPro" },
      { label: "Sheets", value: "500" },
      { label: "Weight", value: "80gsm" },
    ],
    images: [
      "/a4-white-copy-paper-ream.jpg",
      "/a4-white-copy-paper-ream.jpg",
      "/a4-white-copy-paper-ream.jpg",
      "/a4-white-copy-paper-ream.jpg",
    ],
    sizes: [],
  },
  {
    id: 26,
    name: "Sticky Notes Multi-Pack",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "stationery",
    brand: "StickIt",
    reference: "12 pads",
    description:
      "Colorful sticky notes in various sizes and colors. Perfect for reminders, bookmarks, and quick notes. Strong adhesive that doesn't damage surfaces.",
    specs: [
      { label: "Brand", value: "StickIt" },
      { label: "Pads", value: "12 pads" },
      { label: "Colors", value: "Assorted" },
    ],
    images: [
      "/colorful-sticky-notes-pack.jpg",
      "/colorful-sticky-notes-pack.jpg",
      "/colorful-sticky-notes-pack.jpg",
      "/colorful-sticky-notes-pack.jpg",
    ],
    sizes: [],
  },
  {
    id: 27,
    name: "Desk Organizer Wooden",
    price: 380,
    originalPrice: 580,
    condition: "Like New",
    category: "stationery",
    brand: "OfficePro",
    reference: "5 compartments",
    description:
      "Elegant wooden desk organizer with multiple compartments for pens, paper clips, and office supplies. Natural wood finish adds sophistication.",
    specs: [
      { label: "Brand", value: "OfficePro" },
      { label: "Material", value: "Bamboo wood" },
      { label: "Compartments", value: "5" },
    ],
    images: [
      "/wooden-desk-organizer.jpg",
      "/wooden-desk-organizer.jpg",
      "/wooden-desk-organizer.jpg",
      "/wooden-desk-organizer.jpg",
    ],
    sizes: [],
  },
  {
    id: 28,
    name: "Stapler Heavy Duty",
    price: 220,
    originalPrice: 350,
    condition: "Excellent",
    category: "stationery",
    brand: "StapleFast",
    reference: "50 sheet capacity",
    description:
      "Heavy-duty stapler with 50-sheet capacity and durable metal construction. Includes staple remover and comes with 1000 staples.",
    specs: [
      { label: "Brand", value: "StapleFast" },
      { label: "Capacity", value: "50 sheets" },
      { label: "Material", value: "Metal" },
    ],
    images: [
      "/heavy-duty-metal-stapler.jpg",
      "/heavy-duty-metal-stapler.jpg",
      "/heavy-duty-metal-stapler.jpg",
      "/heavy-duty-metal-stapler.jpg",
    ],
    sizes: [],
  },
  {
    id: 29,
    name: "Paper Clips Box 500pcs",
    price: 60,
    originalPrice: 120,
    condition: "Very Good",
    category: "stationery",
    brand: "ClipIt",
    reference: "500 pieces",
    description:
      "Standard silver paper clips in convenient storage box. Rust-resistant finish and smooth edges prevent paper tearing.",
    specs: [
      { label: "Brand", value: "ClipIt" },
      { label: "Quantity", value: "500 pieces" },
      { label: "Size", value: "Standard" },
    ],
    images: [
      "/box-of-paper-clips.jpg",
      "/box-of-paper-clips.jpg",
      "/box-of-paper-clips.jpg",
      "/box-of-paper-clips.jpg",
    ],
    sizes: [],
  },
  {
    id: 30,
    name: "Highlighter Markers Set",
    price: 140,
    originalPrice: 220,
    condition: "Good",
    category: "stationery",
    brand: "BrightMark",
    reference: "Pack of 6",
    description:
      "Fluorescent highlighter markers in vibrant colors. Chisel tip for both broad and fine highlighting. Quick-drying ink that won't bleed through paper.",
    specs: [
      { label: "Brand", value: "BrightMark" },
      { label: "Quantity", value: "6 markers" },
      { label: "Colors", value: "Assorted fluorescent" },
    ],
    images: [
      "/colorful-highlighter-markers.jpg",
      "/colorful-highlighter-markers.jpg",
      "/colorful-highlighter-markers.jpg",
      "/colorful-highlighter-markers.jpg",
    ],
    sizes: [],
  },
  {
    id: 31,
    name: "Filing Folders Set of 10",
    price: 160,
    originalPrice: 280,
    condition: "Like New",
    category: "stationery",
    brand: "FileOrg",
    reference: "10 folders",
    description:
      "Durable filing folders in assorted colors for easy document organization. Letter size with reinforced tabs and expandable design.",
    specs: [
      { label: "Brand", value: "FileOrg" },
      { label: "Quantity", value: "10 folders" },
      { label: "Size", value: "Letter" },
    ],
    images: [
      "/colored-filing-folders.jpg",
      "/colored-filing-folders.jpg",
      "/colored-filing-folders.jpg",
      "/colored-filing-folders.jpg",
    ],
    sizes: [],
  },
  {
    id: 32,
    name: "Calculator Scientific",
    price: 320,
    originalPrice: 500,
    condition: "Excellent",
    category: "stationery",
    brand: "MathPro",
    reference: "Model: MP-240",
    description:
      "Scientific calculator with 240 functions including trigonometry, statistics, and algebra. Large display and dual power (solar + battery).",
    specs: [
      { label: "Brand", value: "MathPro" },
      { label: "Functions", value: "240+" },
      { label: "Power", value: "Solar + Battery" },
    ],
    images: [
      "/scientific-calculator.jpg",
      "/scientific-calculator.jpg",
      "/scientific-calculator.jpg",
      "/scientific-calculator.jpg",
    ],
    sizes: [],
  },
  {
    id: 33,
    name: "Correction Tape Pack",
    price: 80,
    originalPrice: 150,
    condition: "Very Good",
    category: "stationery",
    brand: "CorrectIt",
    reference: "Pack of 3",
    description:
      "White correction tape for instant corrections. Smooth application, dries instantly, and can write over immediately. No mess or odor.",
    specs: [
      { label: "Brand", value: "CorrectIt" },
      { label: "Quantity", value: "3 dispensers" },
      { label: "Length", value: "5mm x 8m each" },
    ],
    images: [
      "/correction-tape-dispenser.jpg",
      "/correction-tape-dispenser.jpg",
      "/correction-tape-dispenser.jpg",
      "/correction-tape-dispenser.jpg",
    ],
    sizes: [],
  },
  {
    id: 34,
    name: "Ruler Stainless Steel",
    price: 90,
    originalPrice: 160,
    condition: "Good",
    category: "stationery",
    brand: "Measure",
    reference: "12 inches",
    description:
      "Durable stainless steel ruler with etched markings that won't fade. Features both metric and imperial measurements with non-slip backing.",
    specs: [
      { label: "Brand", value: "Measure" },
      { label: "Length", value: "12 inches / 30cm" },
      { label: "Material", value: "Stainless steel" },
    ],
    images: [
      "/stainless-steel-ruler.jpg",
      "/stainless-steel-ruler.jpg",
      "/stainless-steel-ruler.jpg",
      "/stainless-steel-ruler.jpg",
    ],
    sizes: [],
  },
  {
    id: 35,
    name: "Binder Clips Assorted",
    price: 100,
    originalPrice: 180,
    condition: "Like New",
    category: "stationery",
    brand: "HoldFast",
    reference: "60 pieces",
    description:
      "Assorted size binder clips in small, medium, and large. Strong spring steel construction with rust-resistant finish for secure grip.",
    specs: [
      { label: "Brand", value: "HoldFast" },
      { label: "Quantity", value: "60 pieces" },
      { label: "Sizes", value: "Small, Medium, Large" },
    ],
    images: [
      "/assorted-size-binder-clips.jpg",
      "/assorted-size-binder-clips.jpg",
      "/assorted-size-binder-clips.jpg",
      "/assorted-size-binder-clips.jpg",
    ],
    sizes: [],
  },
  {
    id: 36,
    name: "Whiteboard Markers Set",
    price: 180,
    originalPrice: 300,
    condition: "Excellent",
    category: "stationery",
    brand: "BoardWrite",
    reference: "Pack of 8",
    description:
      "Low-odor dry erase whiteboard markers in vibrant colors. Bullet tip for consistent lines, and easy erasing without ghosting.",
    specs: [
      { label: "Brand", value: "BoardWrite" },
      { label: "Quantity", value: "8 markers" },
      { label: "Colors", value: "Assorted" },
    ],
    images: [
      "/whiteboard-markers-colors.jpg",
      "/whiteboard-markers-colors.jpg",
      "/whiteboard-markers-colors.jpg",
      "/whiteboard-markers-colors.jpg",
    ],
    sizes: [],
  },
  {
    id: 37,
    name: "Notebook Spiral A5",
    price: 80,
    originalPrice: 140,
    condition: "Very Good",
    category: "stationery",
    brand: "NotePad",
    reference: "100 pages",
    description:
      "Spiral-bound A5 notebook with ruled pages and durable cover. Perfect for note-taking, sketching, or journaling on the go.",
    specs: [
      { label: "Brand", value: "NotePad" },
      { label: "Size", value: "A5" },
      { label: "Pages", value: "100 sheets" },
    ],
    images: [
      "/spiral-bound-notebook.jpg",
      "/spiral-bound-notebook.jpg",
      "/spiral-bound-notebook.jpg",
      "/spiral-bound-notebook.jpg",
    ],
    sizes: [],
  },
  {
    id: 38,
    name: "Envelope Pack 50pcs",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "stationery",
    brand: "MailPro",
    reference: "50 envelopes",
    description:
      "White business envelopes with self-seal closure. Standard #10 size perfect for letters, invoices, and professional correspondence.",
    specs: [
      { label: "Brand", value: "MailPro" },
      { label: "Quantity", value: "50 envelopes" },
      { label: "Size", value: "#10 (4.125 x 9.5 inch)" },
    ],
    images: [
      "/white-envelopes-pack.jpg",
      "/white-envelopes-pack.jpg",
      "/white-envelopes-pack.jpg",
      "/white-envelopes-pack.jpg",
    ],
    sizes: [],
  },
  {
    id: 39,
    name: "Scissors Professional",
    price: 150,
    originalPrice: 250,
    condition: "Like New",
    category: "stationery",
    brand: "CutPro",
    reference: "8 inches",
    description:
      "Professional-grade scissors with stainless steel blades and comfortable soft-grip handles. Perfect for cutting paper, fabric, and more.",
    specs: [
      { label: "Brand", value: "CutPro" },
      { label: "Length", value: "8 inches" },
      { label: "Material", value: "Stainless steel" },
    ],
    images: [
      "/professional-scissors.jpg",
      "/professional-scissors.jpg",
      "/professional-scissors.jpg",
      "/professional-scissors.jpg",
    ],
    sizes: [],
  },
  {
    id: 40,
    name: "Tape Dispenser Desktop",
    price: 110,
    originalPrice: 180,
    condition: "Excellent",
    category: "stationery",
    brand: "TapeFix",
    reference: "With tape roll",
    description:
      "Weighted desktop tape dispenser with non-slip base for one-handed operation. Includes one roll of transparent tape.",
    specs: [
      { label: "Brand", value: "TapeFix" },
      { label: "Features", value: "Non-slip base" },
      { label: "Includes", value: "1 tape roll" },
    ],
    images: [
      "/desktop-tape-dispenser.jpg",
      "/desktop-tape-dispenser.jpg",
      "/desktop-tape-dispenser.jpg",
      "/desktop-tape-dispenser.jpg",
    ],
    sizes: [],
  },
  {
    id: 41,
    name: "Cotton Casual Shirt",
    price: 350,
    originalPrice: 550,
    condition: "Like New",
    category: "apparel",
    brand: "Urban Threads",
    reference: "Size: M, L, XL",
    description:
      "Comfortable casual cotton shirt with button-down collar and chest pocket. Breathable fabric perfect for everyday wear.",
    specs: [
      { label: "Brand", value: "Urban Threads" },
      { label: "Material", value: "100% Cotton" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/casual-cotton-button-up-shirt.jpg",
      "/casual-cotton-button-up-shirt.jpg",
      "/casual-cotton-button-up-shirt.jpg",
      "/casual-cotton-button-up-shirt.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 42,
    name: "Denim Jacket",
    price: 680,
    originalPrice: 950,
    condition: "Excellent",
    category: "apparel",
    brand: "Denim Co",
    reference: "Size: S, M, L, XL",
    description:
      "Classic blue denim jacket with button closure. Durable construction with multiple pockets and a timeless design.",
    specs: [
      { label: "Brand", value: "Denim Co" },
      { label: "Material", value: "Denim" },
      { label: "Available Sizes", value: "S, M, L, XL" },
    ],
    images: [
      "/classic-blue-denim-jacket.jpg",
      "/classic-blue-denim-jacket.jpg",
      "/classic-blue-denim-jacket.jpg",
      "/classic-blue-denim-jacket.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 43,
    name: "Cotton T-Shirt Plain",
    price: 180,
    originalPrice: 300,
    condition: "Very Good",
    category: "apparel",
    brand: "BasicWear",
    reference: "Size: S, M, L, XL, XXL",
    description: "Soft cotton plain t-shirt with crew neck. Comfortable fit perfect for casual everyday wear.",
    specs: [
      { label: "Brand", value: "BasicWear" },
      { label: "Material", value: "100% Cotton" },
      { label: "Available Sizes", value: "S, M, L, XL, XXL" },
    ],
    images: [
      "/plain-cotton-t-shirt.jpg",
      "/plain-cotton-t-shirt.jpg",
      "/plain-cotton-t-shirt.jpg",
      "/plain-cotton-t-shirt.jpg",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 44,
    name: "Polo Shirt Striped",
    price: 320,
    originalPrice: 500,
    condition: "Good",
    category: "apparel",
    brand: "SportStyle",
    reference: "Size: M, L, XL",
    description:
      "Classic striped polo shirt with ribbed collar and cuffs. Breathable pique cotton fabric suitable for casual and semi-formal occasions.",
    specs: [
      { label: "Brand", value: "SportStyle" },
      { label: "Material", value: "Pique cotton" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/striped-polo-shirt.jpg",
      "/striped-polo-shirt.jpg",
      "/striped-polo-shirt.jpg",
      "/striped-polo-shirt.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 45,
    name: "Formal Dress Shirt",
    price: 450,
    originalPrice: 700,
    condition: "Like New",
    category: "apparel",
    brand: "Executive",
    reference: "Size: M, L, XL",
    description:
      "Crisp white formal dress shirt with French cuffs and spread collar. Perfect for business meetings and formal events.",
    specs: [
      { label: "Brand", value: "Executive" },
      { label: "Material", value: "Cotton blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/white-formal-dress-shirt.jpg",
      "/white-formal-dress-shirt.jpg",
      "/white-formal-dress-shirt.jpg",
      "/white-formal-dress-shirt.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 46,
    name: "Chino Pants Slim Fit",
    price: 520,
    originalPrice: 800,
    condition: "Excellent",
    category: "apparel",
    brand: "FitWear",
    reference: "Size: 30, 32, 34",
    description:
      "Modern slim-fit chino pants with stretch fabric for comfort. Features classic five-pocket styling and belt loops.",
    specs: [
      { label: "Brand", value: "FitWear" },
      { label: "Material", value: "Cotton twill with stretch" },
      { label: "Available Sizes", value: "30, 32, 34 waist" },
    ],
    images: [
      "/slim-fit-chino-pants.jpg",
      "/slim-fit-chino-pants.jpg",
      "/slim-fit-chino-pants.jpg",
      "/slim-fit-chino-pants.jpg",
    ],
    sizes: ["30", "32", "34"],
  },
  {
    id: 47,
    name: "Cotton Shorts Casual",
    price: 280,
    originalPrice: 450,
    condition: "Very Good",
    category: "apparel",
    brand: "Summer",
    reference: "Size: M, L, XL",
    description:
      "Lightweight cotton shorts with elastic waistband and drawstring. Perfect for summer activities and casual wear.",
    specs: [
      { label: "Brand", value: "Summer" },
      { label: "Material", value: "100% Cotton" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/casual-cotton-shorts.jpg",
      "/casual-cotton-shorts.jpg",
      "/casual-cotton-shorts.jpg",
      "/casual-cotton-shorts.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 48,
    name: "Hoodie Pullover",
    price: 420,
    originalPrice: 650,
    condition: "Good",
    category: "apparel",
    brand: "CozyWear",
    reference: "Size: M, L, XL",
    description:
      "Comfortable pullover hoodie with kangaroo pocket and adjustable drawstring hood. Soft fleece lining for extra warmth.",
    specs: [
      { label: "Brand", value: "CozyWear" },
      { label: "Material", value: "Cotton-poly blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/pullover-hoodie-sweatshirt.jpg",
      "/pullover-hoodie-sweatshirt.jpg",
      "/pullover-hoodie-sweatshirt.jpg",
      "/pullover-hoodie-sweatshirt.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 49,
    name: "Athletic Track Pants",
    price: 380,
    originalPrice: 600,
    condition: "Like New",
    category: "apparel",
    brand: "ActiveFit",
    reference: "Size: M, L, XL",
    description:
      "Performance track pants with moisture-wicking fabric and zippered pockets. Ideal for workouts and athleisure wear.",
    specs: [
      { label: "Brand", value: "ActiveFit" },
      { label: "Material", value: "Polyester blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/athletic-track-pants.jpg",
      "/athletic-track-pants.jpg",
      "/athletic-track-pants.jpg",
      "/athletic-track-pants.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 50,
    name: "Cardigan Sweater",
    price: 480,
    originalPrice: 750,
    condition: "Excellent",
    category: "apparel",
    brand: "KnitStyle",
    reference: "Size: M, L, XL",
    description:
      "Classic button-front cardigan sweater in soft knit fabric. Features ribbed cuffs and hem with functional front pockets.",
    specs: [
      { label: "Brand", value: "KnitStyle" },
      { label: "Material", value: "Acrylic-wool blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/button-cardigan-sweater.jpg",
      "/button-cardigan-sweater.jpg",
      "/button-cardigan-sweater.jpg",
      "/button-cardigan-sweater.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 51,
    name: "Baseball Cap Cotton",
    price: 150,
    originalPrice: 250,
    condition: "Very Good",
    category: "apparel",
    brand: "CapStyle",
    reference: "One Size",
    description:
      "Classic cotton baseball cap with adjustable strap. Curved brim and embroidered eyelets for breathability.",
    specs: [
      { label: "Brand", value: "CapStyle" },
      { label: "Material", value: "100% Cotton" },
      { label: "Size", value: "Adjustable" },
    ],
    images: [
      "/cotton-baseball-cap.jpg",
      "/cotton-baseball-cap.jpg",
      "/cotton-baseball-cap.jpg",
      "/cotton-baseball-cap.jpg",
    ],
    sizes: ["One Size"],
  },
  {
    id: 52,
    name: "Cotton Socks Pack of 5",
    price: 120,
    originalPrice: 200,
    condition: "Good",
    category: "apparel",
    brand: "SockFit",
    reference: "Size: 6-11",
    description:
      "Comfortable cotton crew socks in assorted colors. Reinforced heel and toe for durability with elastic arch support.",
    specs: [
      { label: "Brand", value: "SockFit" },
      { label: "Material", value: "Cotton blend" },
      { label: "Pack", value: "5 pairs" },
    ],
    images: ["/cotton-socks-pack.jpg", "/cotton-socks-pack.jpg", "/cotton-socks-pack.jpg", "/cotton-socks-pack.jpg"],
    sizes: ["6-11"],
  },
  {
    id: 53,
    name: "Leather Belt Classic",
    price: 350,
    originalPrice: 550,
    condition: "Like New",
    category: "apparel",
    brand: "BeltPro",
    reference: "Size: 32-38",
    description: "Genuine leather belt with polished metal buckle. Classic design suitable for casual and formal wear.",
    specs: [
      { label: "Brand", value: "BeltPro" },
      { label: "Material", value: "Genuine leather" },
      { label: "Available Sizes", value: "32-38 waist" },
    ],
    images: [
      "/classic-leather-belt.jpg",
      "/classic-leather-belt.jpg",
      "/classic-leather-belt.jpg",
      "/classic-leather-belt.jpg",
    ],
    sizes: ["32", "34", "36", "38"],
  },
  {
    id: 54,
    name: "Scarf Wool Blend",
    price: 280,
    originalPrice: 450,
    condition: "Excellent",
    category: "apparel",
    brand: "WarmWrap",
    reference: "70 x 12 inches",
    description: "Soft wool-blend scarf with fringe ends. Provides warmth and style during cold weather.",
    specs: [
      { label: "Brand", value: "WarmWrap" },
      { label: "Material", value: "Wool-acrylic blend" },
      { label: "Dimensions", value: "70 x 12 inches" },
    ],
    images: ["/wool-blend-scarf.jpg", "/wool-blend-scarf.jpg", "/wool-blend-scarf.jpg", "/wool-blend-scarf.jpg"],
    sizes: [],
  },
  {
    id: 55,
    name: "Gloves Winter Knit",
    price: 180,
    originalPrice: 300,
    condition: "Very Good",
    category: "apparel",
    brand: "WarmHands",
    reference: "One Size",
    description: "Warm knit gloves with soft fleece lining. Stretchy fit with ribbed cuffs to keep cold air out.",
    specs: [
      { label: "Brand", value: "WarmHands" },
      { label: "Material", value: "Acrylic knit" },
      { label: "Size", value: "One size fits most" },
    ],
    images: [
      "/knit-winter-gloves.jpg",
      "/knit-winter-gloves.jpg",
      "/knit-winter-gloves.jpg",
      "/knit-winter-gloves.jpg",
    ],
    sizes: ["One Size"],
  },
  {
    id: 56,
    name: "Beanie Hat Knitted",
    price: 140,
    originalPrice: 240,
    condition: "Good",
    category: "apparel",
    brand: "HeadWarm",
    reference: "One Size",
    description: "Classic knitted beanie hat with fold-up cuff. Stretchy fit keeps you warm in cold weather.",
    specs: [
      { label: "Brand", value: "HeadWarm" },
      { label: "Material", value: "Acrylic knit" },
      { label: "Size", value: "One size fits most" },
    ],
    images: [
      "/knitted-beanie-hat.jpg",
      "/knitted-beanie-hat.jpg",
      "/knitted-beanie-hat.jpg",
      "/knitted-beanie-hat.jpg",
    ],
    sizes: ["One Size"],
  },
  {
    id: 57,
    name: "Tank Top Athletic",
    price: 160,
    originalPrice: 280,
    condition: "Like New",
    category: "apparel",
    brand: "GymWear",
    reference: "Size: M, L, XL",
    description:
      "Performance athletic tank top with moisture-wicking fabric. Sleeveless design with racerback style for maximum mobility.",
    specs: [
      { label: "Brand", value: "GymWear" },
      { label: "Material", value: "Polyester blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: ["/athletic-tank-top.jpg", "/athletic-tank-top.jpg", "/athletic-tank-top.jpg", "/athletic-tank-top.jpg"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 58,
    name: "Pajama Set Cotton",
    price: 380,
    originalPrice: 600,
    condition: "Excellent",
    category: "apparel",
    brand: "SleepWell",
    reference: "Size: M, L, XL",
    description:
      "Comfortable cotton pajama set with button-up top and elastic waist pants. Soft fabric ensures a good night's sleep.",
    specs: [
      { label: "Brand", value: "SleepWell" },
      { label: "Material", value: "100% Cotton" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: ["/cotton-pajama-set.jpg", "/cotton-pajama-set.jpg", "/cotton-pajama-set.jpg", "/cotton-pajama-set.jpg"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 59,
    name: "Rain Jacket Windproof",
    price: 550,
    originalPrice: 850,
    condition: "Very Good",
    category: "apparel",
    brand: "WeatherPro",
    reference: "Size: M, L, XL",
    description:
      "Waterproof and windproof rain jacket with adjustable hood. Features sealed seams and zippered pockets.",
    specs: [
      { label: "Brand", value: "WeatherPro" },
      { label: "Material", value: "Waterproof polyester" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: [
      "/windproof-rain-jacket.jpg",
      "/windproof-rain-jacket.jpg",
      "/windproof-rain-jacket.jpg",
      "/windproof-rain-jacket.jpg",
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 60,
    name: "Zip-Up Sweatshirt",
    price: 420,
    originalPrice: 650,
    condition: "Good",
    category: "apparel",
    brand: "ComfortWear",
    reference: "Size: M, L, XL",
    description: "Full-zip sweatshirt with fleece lining and side pockets. Comfortable fit perfect for layering.",
    specs: [
      { label: "Brand", value: "ComfortWear" },
      { label: "Material", value: "Cotton-poly blend" },
      { label: "Available Sizes", value: "M, L, XL" },
    ],
    images: ["/zip-up-sweatshirt.jpg", "/zip-up-sweatshirt.jpg", "/zip-up-sweatshirt.jpg", "/zip-up-sweatshirt.jpg"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 61,
    name: "USB-C Hub Adapter",
    price: 290,
    originalPrice: 450,
    condition: "Good",
    category: "components",
    brand: "TechConnect",
    reference: "7-in-1 Hub",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0 ports, SD card reader, and power delivery. Expands laptop connectivity options.",
    specs: [
      { label: "Brand", value: "TechConnect" },
      { label: "Ports", value: "7 ports" },
      { label: "Features", value: "HDMI 4K, PD charging" },
    ],
    images: [
      "/multi-port-usb-c-hub-adapter.jpg",
      "/multi-port-usb-c-hub-adapter.jpg",
      "/multi-port-usb-c-hub-adapter.jpg",
      "/multi-port-usb-c-hub-adapter.jpg",
    ],
    sizes: [],
  },
  {
    id: 62,
    name: "HDMI Cable 4K Premium",
    price: 180,
    originalPrice: 320,
    condition: "Like New",
    category: "components",
    brand: "CableMax",
    reference: "6 feet",
    description:
      "High-speed HDMI cable supporting 4K@60Hz and HDR. Gold-plated connectors ensure reliable signal transmission.",
    specs: [
      { label: "Brand", value: "CableMax" },
      { label: "Length", value: "6 feet" },
      { label: "Resolution", value: "4K@60Hz" },
    ],
    images: [
      "/high-quality-hdmi-cable.jpg",
      "/high-quality-hdmi-cable.jpg",
      "/high-quality-hdmi-cable.jpg",
      "/high-quality-hdmi-cable.jpg",
    ],
    sizes: [],
  },
  {
    id: 63,
    name: "USB Cable Type-C",
    price: 120,
    originalPrice: 200,
    condition: "Excellent",
    category: "components",
    brand: "FastCharge",
    reference: "3 feet",
    description:
      "Durable USB-C cable with fast charging and data transfer. Braided nylon construction prevents tangling.",
    specs: [
      { label: "Brand", value: "FastCharge" },
      { label: "Length", value: "3 feet" },
      { label: "Speed", value: "USB 3.1" },
    ],
    images: ["/usb-type-c-cable.jpg", "/usb-type-c-cable.jpg", "/usb-type-c-cable.jpg", "/usb-type-c-cable.jpg"],
    sizes: [],
  },
  {
    id: 64,
    name: "Audio Jack Splitter",
    price: 80,
    originalPrice: 150,
    condition: "Very Good",
    category: "components",
    brand: "SoundSplit",
    reference: "1 to 2 splitter",
    description:
      "3.5mm audio jack splitter allowing two headphones to share audio from one device. Compact design with gold-plated connectors.",
    specs: [
      { label: "Brand", value: "SoundSplit" },
      { label: "Type", value: "1 male to 2 female" },
      { label: "Compatibility", value: "3.5mm devices" },
    ],
    images: [
      "/audio-jack-splitter-adapter.jpg",
      "/audio-jack-splitter-adapter.jpg",
      "/audio-jack-splitter-adapter.jpg",
      "/audio-jack-splitter-adapter.jpg",
    ],
    sizes: [],
  },
  {
    id: 65,
    name: "Ethernet Cable Cat6",
    price: 150,
    originalPrice: 250,
    condition: "Good",
    category: "components",
    brand: "NetConnect",
    reference: "10 feet",
    description:
      "Cat6 ethernet cable for reliable high-speed internet connection. Supports up to 10 Gbps with snagless connectors.",
    specs: [
      { label: "Brand", value: "NetConnect" },
      { label: "Length", value: "10 feet" },
      { label: "Speed", value: "Up to 10 Gbps" },
    ],
    images: [
      "/ethernet-cable-cat6.jpg",
      "/ethernet-cable-cat6.jpg",
      "/ethernet-cable-cat6.jpg",
      "/ethernet-cable-cat6.jpg",
    ],
    sizes: [],
  },
  {
    id: 66,
    name: "AUX Audio Cable",
    price: 110,
    originalPrice: 180,
    condition: "Like New",
    category: "components",
    brand: "AudioLink",
    reference: "3.5mm cable",
    description:
      "3.5mm auxiliary audio cable for connecting devices to speakers or car stereos. Gold-plated connectors for better sound quality.",
    specs: [
      { label: "Brand", value: "AudioLink" },
      { label: "Length", value: "6 feet" },
      { label: "Connectors", value: "3.5mm male to male" },
    ],
    images: ["/audio-aux-cable.jpg", "/audio-aux-cable.jpg", "/audio-aux-cable.jpg", "/audio-aux-cable.jpg"],
    sizes: [],
  },
  {
    id: 67,
    name: "VGA to HDMI Adapter",
    price: 160,
    originalPrice: 250,
    condition: "Excellent",
    category: "components",
    brand: "DisplayLink",
    reference: "Converter",
    description: "VGA to HDMI converter adapter with audio support. Converts analog VGA signal to digital HDMI output.",
    specs: [
      { label: "Brand", value: "DisplayLink" },
      { label: "Input", value: "VGA" },
      { label: "Output", value: "HDMI" },
    ],
    images: [
      "/vga-to-hdmi-adapter.jpg",
      "/vga-to-hdmi-adapter.jpg",
      "/vga-to-hdmi-adapter.jpg",
      "/vga-to-hdmi-adapter.jpg",
    ],
    sizes: [],
  },
  {
    id: 68,
    name: "DisplayPort Cable",
    price: 190,
    originalPrice: 300,
    condition: "Very Good",
    category: "components",
    brand: "ScreenConnect",
    reference: "6 feet",
    description: "DisplayPort cable supporting 4K@60Hz resolution. Latching connectors ensure secure connection.",
    specs: [
      { label: "Brand", value: "ScreenConnect" },
      { label: "Length", value: "6 feet" },
      { label: "Resolution", value: "4K@60Hz" },
    ],
    images: ["/displayport-cable.jpg", "/displayport-cable.jpg", "/displayport-cable.jpg", "/displayport-cable.jpg"],
    sizes: [],
  },
  {
    id: 69,
    name: "SD Card Reader USB",
    price: 140,
    originalPrice: 220,
    condition: "Good",
    category: "components",
    brand: "DataRead",
    reference: "USB 3.0",
    description:
      "USB 3.0 SD card reader supporting SD, SDHC, and SDXC cards. Fast transfer speeds for photographers and videographers.",
    specs: [
      { label: "Brand", value: "DataRead" },
      { label: "Interface", value: "USB 3.0" },
      { label: "Compatibility", value: "SD, SDHC, SDXC" },
    ],
    images: [
      "/usb-sd-card-reader.jpg",
      "/usb-sd-card-reader.jpg",
      "/usb-sd-card-reader.jpg",
      "/usb-sd-card-reader.jpg",
    ],
    sizes: [],
  },
  {
    id: 70,
    name: "Cable Ties Pack 100",
    price: 110,
    originalPrice: 160,
    condition: "Like New",
    category: "components",
    brand: "BundlePro",
    reference: "100 pieces",
    description:
      "Pack of 100 cable ties in assorted sizes for organizing cables and wires. Durable nylon construction with self-locking mechanism.",
    specs: [
      { label: "Brand", value: "BundlePro" },
      { label: "Quantity", value: "100 ties" },
      { label: "Sizes", value: "Assorted" },
    ],
    images: ["/cable-ties-pack.jpg", "/cable-ties-pack.jpg", "/cable-ties-pack.jpg", "/cable-ties-pack.jpg"],
    sizes: [],
  },
  {
    id: 71,
    name: "LED Strip Lights RGB",
    price: 350,
    originalPrice: 550,
    condition: "Excellent",
    category: "components",
    brand: "LightUp",
    reference: "16.4 feet",
    description:
      "RGB LED strip lights with remote control and multiple color modes. Adhesive backing for easy installation on any surface.",
    specs: [
      { label: "Brand", value: "LightUp" },
      { label: "Length", value: "16.4 feet" },
      { label: "Features", value: "Remote control, 20+ colors" },
    ],
    images: [
      "/rgb-led-strip-lights.jpg",
      "/rgb-led-strip-lights.jpg",
      "/rgb-led-strip-lights.jpg",
      "/rgb-led-strip-lights.jpg",
    ],
    sizes: [],
  },
  {
    id: 72,
    name: "Power Strip Surge Protector",
    price: 280,
    originalPrice: 450,
    condition: "Very Good",
    category: "components",
    brand: "PowerSafe",
    reference: "6 outlets",
    description:
      "6-outlet surge protector power strip with 2 USB ports. Provides protection against power surges and spikes.",
    specs: [
      { label: "Brand", value: "PowerSafe" },
      { label: "Outlets", value: "6 AC + 2 USB" },
      { label: "Protection", value: "1200 Joules" },
    ],
    images: [
      "/power-strip-surge-protector.jpg",
      "/power-strip-surge-protector.jpg",
      "/power-strip-surge-protector.jpg",
      "/power-strip-surge-protector.jpg",
    ],
    sizes: [],
  },
  {
    id: 73,
    name: "Battery Pack AA Rechargeable",
    price: 220,
    originalPrice: 350,
    condition: "Good",
    category: "components",
    brand: "PowerCell",
    reference: "8 batteries + charger",
    description:
      "Pack of 8 rechargeable AA batteries with smart charger. High capacity 2800mAh batteries for long-lasting power.",
    specs: [
      { label: "Brand", value: "PowerCell" },
      { label: "Quantity", value: "8 batteries" },
      { label: "Capacity", value: "2800mAh" },
    ],
    images: [
      "/rechargeable-aa-batteries.jpg",
      "/rechargeable-aa-batteries.jpg",
      "/rechargeable-aa-batteries.jpg",
      "/rechargeable-aa-batteries.jpg",
    ],
    sizes: [],
  },
  {
    id: 74,
    name: "Fan USB Desk Portable",
    price: 180,
    originalPrice: 280,
    condition: "Like New",
    category: "components",
    brand: "CoolBreeze",
    reference: "Portable fan",
    description:
      "USB-powered portable desk fan with 3 speed settings. Quiet operation and adjustable angle for personalized cooling.",
    specs: [
      { label: "Brand", value: "CoolBreeze" },
      { label: "Power", value: "USB" },
      { label: "Speeds", value: "3 settings" },
    ],
    images: ["/usb-desk-fan.jpg", "/usb-desk-fan.jpg", "/usb-desk-fan.jpg", "/usb-desk-fan.jpg"],
    sizes: [],
  },
  {
    id: 75,
    name: "Webcam Privacy Cover",
    price: 110,
    originalPrice: 150,
    condition: "Excellent",
    category: "components",
    brand: "PrivacyShield",
    reference: "3-pack",
    description:
      "Webcam privacy cover slider for laptops, tablets, and desktops. Ultra-thin design doesn't interfere with closing your device.",
    specs: [
      { label: "Brand", value: "PrivacyShield" },
      { label: "Quantity", value: "3 covers" },
      { label: "Thickness", value: "0.7mm" },
    ],
    images: [
      "/webcam-privacy-cover.jpg",
      "/webcam-privacy-cover.jpg",
      "/webcam-privacy-cover.jpg",
      "/webcam-privacy-cover.jpg",
    ],
    sizes: [],
  },
]

// CHANGE: Make component async and await params (Next.js 16 requirement)
// export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params

// Use useParams hook to get route parameters since this is a client component
export default function ProductDetail() {
  const params = useParams()
  const productId = Number(params.id)
  const product = products.find((p) => p.id === productId)
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [reviewFilter, setReviewFilter] = useState<number | null>(null)

  useEffect(() => {
    if (product?.sizes && product.sizes.length > 0 && !selectedSize) {
      setSelectedSize(product.sizes[0])
    }
  }, [product, selectedSize])

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/shop">Back to Shop</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const inWishlist = isInWishlist(product.id)

  const allReviews = [
    {
      name: "Sarah Johnson",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Excellent condition, exactly as described. Very happy with my purchase! The product exceeded my expectations.",
      avatar: "/diverse-group-avatars.png",
      verified: true,
      helpful: 24,
    },
    {
      name: "Michael Chen",
      rating: 5,
      date: "1 month ago",
      comment: "Great value for money. The item arrived quickly and was well-packaged. Highly recommend this seller!",
      avatar: "/abstract-profile.png",
      verified: true,
      helpful: 18,
    },
    {
      name: "Emma Williams",
      rating: 4,
      date: "2 months ago",
      comment: "Good product overall. Minor signs of use but nothing major. Works perfectly fine.",
      avatar: "/customer-avatar-.jpg",
      verified: true,
      helpful: 12,
    },
    {
      name: "David Brown",
      rating: 5,
      date: "3 weeks ago",
      comment:
        "Amazing quality! Better than I expected for a pre-owned item. Will definitely buy from SecondLook again.",
      avatar: "/professional-seller.jpg",
      verified: true,
      helpful: 30,
    },
    {
      name: "Lisa Anderson",
      rating: 4,
      date: "1 month ago",
      comment: "Very satisfied with this purchase. The condition was as described and shipping was fast.",
      avatar: "/diverse-group-avatars.png",
      verified: false,
      helpful: 8,
    },
    {
      name: "James Wilson",
      rating: 5,
      date: "2 weeks ago",
      comment: "Perfect! Looks brand new and works flawlessly. Great deal for the price.",
      avatar: "/abstract-profile.png",
      verified: true,
      helpful: 15,
    },
  ]

  const ratingStats = {
    average: 4.7,
    total: allReviews.length,
    breakdown: {
      5: allReviews.filter((r) => r.rating === 5).length,
      4: allReviews.filter((r) => r.rating === 4).length,
      3: allReviews.filter((r) => r.rating === 3).length,
      2: allReviews.filter((r) => r.rating === 2).length,
      1: allReviews.filter((r) => r.rating === 1).length,
    },
  }

  const filteredReviews = reviewFilter ? allReviews.filter((r) => r.rating === reviewFilter) : allReviews

  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)
    .map((p) => ({
      ...p,
      rating: Number((4.0 + Math.random()).toFixed(1)), // Generate rating between 4.0-5.0
      reviews: Math.floor(Math.random() * 50) + 10, // Generate review count 10-60
    }))

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      condition: product.condition,
      image: product.images[0],
      reference: product.reference,
      size: selectedSize || undefined, // Add selected size to cart item
    })
  }

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        condition: product.condition,
        image: product.images[0],
        category: product.category,
        brand: product.brand,
      })
    }
  }

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/shop">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shop
            </Link>
          </Button>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-border"
                    }`}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
                    <h1 className="text-3xl md:text-4xl font-serif">{product.name}</h1>
                  </div>
                  <Button
                    variant={inWishlist ? "default" : "outline"}
                    size="icon"
                    className="shrink-0"
                    onClick={handleWishlistToggle}
                  >
                    <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
                  </Button>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(128 reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <Badge variant="destructive" className="text-sm">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </Badge>
              </div>

              {/* Condition */}
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  <Shield className="w-3 h-3 mr-1" />
                  {product.condition}
                </Badge>
                <span className="text-sm text-muted-foreground">{product.reference}</span>
              </div>

              <Separator />

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium mb-3">Select Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border-2 rounded-lg text-sm font-medium transition-all ${
                          selectedSize === size
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border hover:border-primary"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="text-sm font-medium mb-2">Description</h3>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-sm font-medium mb-3">Specifications</h3>
                <dl className="space-y-2">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <dt className="text-muted-foreground">{spec.label}</dt>
                      <dd className="font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Separator />

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">Quantity:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <Button variant="ghost" size="icon" onClick={decreaseQuantity} className="h-10 w-10">
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={increaseQuantity} className="h-10 w-10">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button size="lg" className="w-full" onClick={handleAddToCart}>
                  Add to Cart
                </Button>
              </div>

              {/* Trust Badges */}
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <Shield className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <p className="text-xs font-medium">Authenticity Verified</p>
                    </div>
                    <div>
                      <Star className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <p className="text-xs font-medium">Quality Checked</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Reviews Section Start */}
          <div className="mt-16 max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Customer Reviews</h2>
                <p className="text-muted-foreground text-base md:text-lg">Real feedback from verified buyers</p>
              </div>
              <Button size="lg" className="w-full md:w-auto gap-2 bg-green-600 hover:bg-green-700 text-white shadow-lg">
                <Star className="w-5 h-5" />
                Write a Review
              </Button>
            </div>

            <div className="mb-8 md:mb-12 bg-card rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 md:gap-4 mb-4">
                    <div className="text-5xl md:text-7xl font-black bg-gradient-to-br from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      {ratingStats.average}
                    </div>
                    <div className="text-left">
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 md:w-7 md:h-7 ${i < Math.floor(ratingStats.average) ? "fill-green-500 text-green-500" : "fill-gray-300 text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm md:text-base text-muted-foreground font-medium">
                        {ratingStats.total} Reviews
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 md:space-y-3">
                  {[5, 4, 3, 2, 1].map((rating) => {
                    const count = ratingStats.breakdown[rating as keyof typeof ratingStats.breakdown]
                    const percentage = (count / ratingStats.total) * 100
                    return (
                      <button
                        key={rating}
                        onClick={() => setReviewFilter(reviewFilter === rating ? null : rating)}
                        className={`w-full group transition-all ${reviewFilter === rating ? "scale-[1.02]" : ""}`}
                      >
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="flex items-center gap-1 min-w-[60px] md:min-w-[80px]">
                            <span className="font-semibold text-xs md:text-sm">{rating}</span>
                            <Star className="w-3 h-3 md:w-4 md:h-4 fill-green-500 text-green-500" />
                          </div>
                          <div className="flex-1 h-2 md:h-3 bg-white dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                reviewFilter === rating
                                  ? "bg-gradient-to-r from-green-600 to-emerald-600"
                                  : "bg-gradient-to-r from-green-400 to-emerald-400 group-hover:from-green-500 group-hover:to-emerald-500"
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="font-bold text-xs md:text-sm min-w-[30px] md:min-w-[40px] text-right">
                            {count}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-green-200 dark:border-green-800">
                <Button
                  size="sm"
                  variant={reviewFilter === null ? "default" : "outline"}
                  onClick={() => setReviewFilter(null)}
                  className={reviewFilter === null ? "bg-green-600 hover:bg-green-700" : ""}
                >
                  All ({ratingStats.total})
                </Button>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <Button
                    key={rating}
                    size="sm"
                    variant={reviewFilter === rating ? "default" : "outline"}
                    onClick={() => setReviewFilter(rating)}
                    className={reviewFilter === rating ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {rating} <Star className="w-3 h-3 ml-1 fill-current" /> (
                    {ratingStats.breakdown[rating as keyof typeof ratingStats.breakdown]})
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((review, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-2xl transition-all duration-300 border-0 bg-card overflow-hidden"
                  >
                    <CardContent className="p-4 md:p-8">
                      <div className="flex gap-3 md:gap-6">
                        <Avatar className="w-12 h-12 md:w-16 md:h-16 ring-2 md:ring-4 ring-green-100 dark:ring-green-900 shadow-lg shrink-0">
                          <AvatarImage src={review.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-lg md:text-2xl">
                            {review.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3 md:mb-4 gap-2">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                                <h4 className="font-bold text-base md:text-xl truncate">{review.name}</h4>
                                {review.verified && (
                                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 shadow-md px-2 md:px-3 py-0.5 md:py-1 text-xs">
                                    <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                                <div className="flex gap-0.5 md:gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 md:w-5 md:h-5 ${i < review.rating ? "fill-green-500 text-green-500" : "fill-gray-200 text-gray-200"}`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs md:text-sm text-muted-foreground font-medium">
                                  {review.date}
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm md:text-base leading-relaxed text-foreground/90 mb-4 md:mb-6">
                            {review.comment}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 md:gap-4 pt-3 md:pt-4 border-t">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1.5 md:gap-2 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950 rounded-full text-xs md:text-sm"
                            >
                              <ThumbsUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
                              <span className="font-semibold">Helpful ({review.helpful})</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1.5 md:gap-2 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950 rounded-full text-xs md:text-sm"
                            >
                              <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                              <span className="font-semibold">Reply</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700">
                  <CardContent className="p-8 md:p-16 text-center">
                    <div className="w-16 md:w-20 h-16 md:h-20 mx-auto mb-4 md:mb-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Star className="w-8 md:w-10 h-8 md:h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold mb-2">No reviews yet</h3>
                    <p className="text-muted-foreground text-sm md:text-base">Be the first to review this product</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
          {/* Reviews Section End */}

          {/* Similar Products Section Start */}
          <div className="mt-20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-1">Similar Products</h2>
                <p className="text-sm md:text-base text-muted-foreground">You might also like these items</p>
              </div>
              <Button variant="outline" asChild className="w-full md:w-auto gap-2 bg-transparent">
                <Link href={`/shop?category=${product.category}`}>
                  View All
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {similarProducts.map((item) => {
                const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                const itemInWishlist = isInWishlist(item.id)
                const isBestOffer = discount >= 40

                return (
                  <Card
                    key={item.id}
                    className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300"
                  >
                    {isBestOffer && (
                      <Badge className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 font-bold text-xs">
                        Best Offer
                      </Badge>
                    )}
                    {discount > 0 && !isBestOffer && (
                      <Badge className="absolute top-3 left-3 z-10 bg-green-600 text-white border-0 font-bold text-xs">
                        {discount}% OFF
                      </Badge>
                    )}

                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur hover:bg-white shadow-md rounded-full w-8 h-8 md:w-10 md:h-10"
                      onClick={() => {
                        if (itemInWishlist) {
                          removeFromWishlist(item.id)
                        } else {
                          addToWishlist({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            condition: item.condition,
                            image: item.images[0],
                            category: item.category,
                            brand: item.brand,
                          })
                        }
                      }}
                    >
                      <Heart
                        className={`w-4 h-4 md:w-5 md:h-5 transition-all ${itemInWishlist ? "fill-red-500 text-red-500 scale-110" : "text-gray-600"}`}
                      />
                    </Button>

                    <Link href={`/product/${item.id}`}>
                      <CardContent className="p-0">
                        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden h-48 md:h-64 rounded-t-lg">
                          <Image
                            src={item.images[0] || "/placeholder.svg"}
                            alt={item.name}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-3 md:p-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-[10px] md:text-xs font-bold text-green-600 uppercase tracking-wide">
                              {item.category}
                            </p>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 md:w-4 md:h-4 fill-green-600 text-green-600" />
                              <span className="text-xs md:text-sm font-semibold">{item.rating}</span>
                              <span className="text-[10px] md:text-xs text-muted-foreground">({item.reviews})</span>
                            </div>
                          </div>
                          <h3 className="font-bold text-sm md:text-base mb-2 line-clamp-2 min-h-[32px] md:min-h-[40px] leading-tight">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 mb-2 md:mb-3">
                            <Badge
                              variant="secondary"
                              className="text-[10px] md:text-xs font-medium px-1.5 md:px-2 py-0.5"
                            >
                              {item.condition}
                            </Badge>
                            <Badge variant="outline" className="text-[10px] md:text-xs px-1.5 md:px-2 py-0.5">
                              {item.brand}
                            </Badge>
                          </div>
                          <div className="flex items-baseline gap-1.5 md:gap-2">
                            <span className="text-lg md:text-2xl font-bold text-green-600">₹{item.price}</span>
                            {item.originalPrice && (
                              <span className="text-xs md:text-sm text-muted-foreground line-through">
                                ₹{item.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Link>
                    <CardContent className="p-3 md:p-4 pt-0">
                      <Button
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-xs md:text-sm h-8 md:h-10"
                        onClick={() => {
                          addItem({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            condition: item.condition,
                            image: item.images[0],
                            reference: item.brand,
                          })
                        }}
                      >
                        <ShoppingCart className="w-3 h-3 md:w-4 md:h-4 mr-1.5 md:mr-2" />
                        ADD TO CART
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
          {/* Similar Products Section End */}
        </div>
      </main>
      <Footer />
    </>
  )
}
