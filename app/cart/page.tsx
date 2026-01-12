"use client"

import Link from "next/link"
import { Trash2, ArrowLeft, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { useCart } from "@/contexts/cart-context"

export default function CartPage() {
  const { items, removeItem, increaseQuantity, decreaseQuantity, total } = useCart()

  const subtotal = total
  const shipping = 0
  const finalTotal = subtotal + shipping

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6 -ml-4">
          <Link href="/shop">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>

        <h1 className="text-3xl md:text-4xl font-serif mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Button asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 shrink-0 bg-secondary rounded-sm overflow-hidden">
                        <img
                          src={item.image || "/placeholder.svg?height=200&width=200"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <div>
                            <h3 className="font-medium">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.reference}</p>
                            <p className="text-sm text-muted-foreground">Condition: {item.condition}</p>
                          </div>
                          <Button variant="ghost" size="icon" className="shrink-0" onClick={() => removeItem(item.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <div className="flex items-center gap-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-none bg-transparent"
                              onClick={() => decreaseQuantity(item.id)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-none bg-transparent"
                              onClick={() => increaseQuantity(item.id)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <span className="text-lg font-semibold">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-xl font-medium mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-accent">Free</span>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between mb-6">
                    <span className="font-medium">Total</span>
                    <span className="text-2xl font-bold">₹{finalTotal.toLocaleString()}</span>
                  </div>

                  <div className="space-y-3">
                    <Button size="lg" className="w-full rounded-none" asChild>
                      <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                    <div className="flex gap-2">
                      <Input placeholder="Promo code" className="rounded-none" />
                      <Button variant="outline" className="rounded-none bg-transparent">
                        Apply
                      </Button>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border">
                    <ul className="space-y-2 text-xs text-muted-foreground">
                      <li>✓ Free shipping on all orders</li>
                      <li>✓ 30-day return policy</li>
                      <li>✓ Authenticity guaranteed</li>
                      <li>✓ Secure payment</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
