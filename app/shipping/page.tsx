import { Card } from "@/components/ui/card"
import { Package, Truck, Shield, Clock } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ShippingPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Shipping & Delivery</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Fast, secure, and insured delivery for your luxury purchases.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <Package className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Secure Packaging</h3>
            <p className="text-muted-foreground leading-relaxed">
              All items are carefully packaged with premium materials to ensure they arrive in perfect condition.
            </p>
          </Card>

          <Card className="p-6">
            <Truck className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Tracked Delivery</h3>
            <p className="text-muted-foreground leading-relaxed">
              Real-time tracking on all shipments so you know exactly when your order will arrive.
            </p>
          </Card>

          <Card className="p-6">
            <Shield className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Fully Insured</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every shipment is fully insured against loss or damage during transit.
            </p>
          </Card>

          <Card className="p-6">
            <Clock className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Fast Processing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Orders are processed within 24-48 hours and shipped via trusted courier services.
            </p>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">Domestic Shipping (India)</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <h3 className="font-semibold">Standard Shipping</h3>
                <p className="text-sm text-muted-foreground">3-5 business days</p>
              </div>
              <p className="font-semibold">Free on orders above ₹50,000</p>
            </div>
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <h3 className="font-semibold">Express Shipping</h3>
                <p className="text-sm text-muted-foreground">1-2 business days</p>
              </div>
              <p className="font-semibold">₹500</p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">Same Day Delivery (Mumbai)</h3>
                <p className="text-sm text-muted-foreground">Available for select areas</p>
              </div>
              <p className="font-semibold">₹1,000</p>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-serif mb-6">International Shipping</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <h3 className="font-semibold">Asia Pacific</h3>
                <p className="text-sm text-muted-foreground">7-10 business days</p>
              </div>
              <p className="font-semibold">₹2,500</p>
            </div>
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <h3 className="font-semibold">Europe & Middle East</h3>
                <p className="text-sm text-muted-foreground">10-14 business days</p>
              </div>
              <p className="font-semibold">₹3,500</p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">Americas & Rest of World</h3>
                <p className="text-sm text-muted-foreground">12-16 business days</p>
              </div>
              <p className="font-semibold">₹4,500</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            *International orders may be subject to customs duties and taxes in the destination country. These charges
            are the responsibility of the customer.
          </p>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
