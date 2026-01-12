import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Package } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <Package className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-serif mb-6">Track Your Order</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Enter your order details below to check the status of your delivery.
            </p>
          </div>

          <Card className="p-8">
            <form className="space-y-6">
              <div>
                <Label htmlFor="order-number">Order Number</Label>
                <Input id="order-number" placeholder="e.g., ORD-12345678" className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">Found in your order confirmation email</p>
              </div>

              <div>
                <Label htmlFor="track-email">Email Address</Label>
                <Input id="track-email" type="email" placeholder="your@email.com" className="mt-2" />
                <p className="text-xs text-muted-foreground mt-1">The email used when placing the order</p>
              </div>

              <Button className="w-full" size="lg">
                Track Order
              </Button>
            </form>
          </Card>

          <Card className="p-6 mt-8 bg-muted/50">
            <h3 className="font-semibold mb-3">Need Help?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              If you're having trouble tracking your order or have questions about delivery, our customer service team
              is here to help.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Email:</span>{" "}
                <a href="mailto:secondlook2727@gmail.com" className="text-primary hover:underline">
                  secondlook2727@gmail.com
                </a>
              </p>
              <p>
                <span className="font-medium">Phone:</span>{" "}
                <a href="tel:+918369536759" className="text-primary hover:underline">
                  +91 8369536759
                </a>
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
