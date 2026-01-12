"use client"

import { useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Check, Package, Truck, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function OrderConfirmationContent() {
  const searchParams = useSearchParams()

  const orderData = useMemo(() => {
    const data = searchParams.get("data")
    if (data) {
      try {
        return JSON.parse(decodeURIComponent(data))
      } catch (e) {
        console.error("Failed to parse order data")
        return null
      }
    }
    return null
  }, [searchParams])

  if (!orderData) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-serif mb-4">No order found</h1>
        <Button asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6">
          <Check className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif mb-3">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Thank you for your purchase. Your order has been successfully placed and will be processed shortly.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-serif mb-1">Order Details</h2>
                  <p className="text-sm text-muted-foreground">Order #{orderData.orderNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">{orderData.orderDate}</p>
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Order Items */}
              <div className="space-y-4 mb-6">
                <h3 className="font-medium text-lg">Items Ordered</h3>
                {orderData.items.map((item: any) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-secondary/30 rounded-sm">
                    <div className="w-20 h-20 shrink-0 bg-background rounded-sm overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg?height=100&width=100"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{item.name}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{item.category}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Quantity: {item.quantity}</span>
                        <span className="font-semibold">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="mb-6" />

              {/* Shipping Information */}
              <div className="space-y-3">
                <h3 className="font-medium text-lg">Shipping Address</h3>
                <div className="p-4 bg-secondary/30 rounded-sm">
                  <p className="font-medium">{orderData.shippingAddress.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{orderData.shippingAddress.address}</p>
                  <p className="text-sm text-muted-foreground">
                    {orderData.shippingAddress.city}, {orderData.shippingAddress.postalCode}
                  </p>
                  <p className="text-sm text-muted-foreground">{orderData.shippingAddress.country}</p>
                  <p className="text-sm text-muted-foreground mt-2">{orderData.shippingAddress.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium text-lg mb-4">What happens next?</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-accent/10 flex items-center justify-center">
                    <Package className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Order Processing</h4>
                    <p className="text-sm text-muted-foreground">
                      We'll verify authenticity and prepare your items for shipping within 1-2 business days.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-accent/10 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Shipping</h4>
                    <p className="text-sm text-muted-foreground">
                      Your order will be shipped with full insurance and tracking. Estimated delivery: 3-5 business
                      days.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-accent/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Email Confirmation</h4>
                    <p className="text-sm text-muted-foreground">
                      A confirmation email has been sent to {orderData.email} with your order details and tracking
                      information.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h3 className="font-medium text-lg mb-4">Order Summary</h3>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{orderData.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-accent">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>₹{orderData.tax.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between mb-6">
                <span className="font-medium">Total Paid</span>
                <span className="text-2xl font-bold">₹{orderData.total.toLocaleString()}</span>
              </div>

              <div className="space-y-3">
                <Button asChild className="w-full rounded-none">
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
                <Button variant="outline" asChild className="w-full rounded-none bg-transparent">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Need help?</p>
                <p className="text-sm">
                  Contact us at{" "}
                  <a href="mailto:support@luxeresale.com" className="text-accent hover:underline">
                    support@luxeresale.com
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
