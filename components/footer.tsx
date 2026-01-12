import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 mt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif mb-4">SECONDLOOK</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Discover the beauty of pre-loved luxury. Sustainable fashion that tells a story.
            </p>
            <div className="flex gap-4 mt-6">
              <Link
                href="https://instagram.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider font-medium mb-4">Shop Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=electronics"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=stationery"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Stationery & Office
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=apparel"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Apparel & Clothing
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=components"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Electronic Components
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider font-medium mb-4">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  href="/authenticity"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Authenticity Guarantee
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider font-medium mb-4">About & Policies</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/sustainability"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sell With Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-sm uppercase tracking-wider font-medium mb-4">Contact</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Shop No. 4, Neeyog Square Mall,
                  <br />
                  Ghatkopar East, Mumbai 400077
                  <br />
                  <span className="font-medium">GST: 27OVCPK7808D1ZA</span>
                </span>
              </li>
              <li className="flex gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-4 h-4 shrink-0 mt-0.5" />
                <a href="tel:+918369536759">+91 8369536759</a>
              </li>
              <li className="flex gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                <a href="mailto:secondlook2727@gmail.com">secondlook2727@gmail.com</a>
              </li>
            </ul>

            <div>
              <h4 className="text-sm uppercase tracking-wider font-medium mb-3">Newsletter</h4>
              <p className="text-xs text-muted-foreground mb-3">Get exclusive offers</p>
              <div className="flex gap-2">
                <Input placeholder="Email" type="email" className="bg-background text-sm h-9" />
                <Button size="sm" className="shrink-0 h-9">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 SecondLook. All rights reserved.</p>
            <div className="flex gap-6 text-xs">
              <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-muted-foreground hover:text-foreground transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
