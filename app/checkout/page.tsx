"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, CreditCard, Smartphone, Truck, Package, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const { isAuthenticated, user, isLoading } = useAuth()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("upi")
  const [deliveryMethod, setDeliveryMethod] = useState("standard")
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    postalCode: "",
    phone: "",
    upiId: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast.error("Please login to proceed with checkout")
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
    }
    checkMobile()
  }, [])

  const deliveryCharges = {
    standard: 0,
    express: 99,
  }
  const shipping = deliveryCharges[deliveryMethod as keyof typeof deliveryCharges]
  const tax = total * 0.18
  const finalTotal = total + shipping + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value
    const id = e.target.id

    if (id === "cardNumber") {
      value = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .substring(0, 19)
    }
    if (id === "expiry") {
      value = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d{0,2})/, "$1/$2")
        .substring(0, 5)
    }
    if (id === "cvv") {
      value = value.replace(/\D/g, "").substring(0, 3)
    }

    setFormData({
      ...formData,
      [id]: value,
    })
  }

  const handleUpiPayment = () => {
    if (!formData.upiId) {
      toast.error("Please enter your UPI ID")
      return
    }

    if (isMobile) {
      const upiUrl = `upi://pay?pa=${formData.upiId}&pn=SecondLook&am=${total}&cu=INR&tn=Payment for Order`

      const link = document.createElement("a")
      link.href = upiUrl
      link.click()

      toast.success("Opening UPI app...")
      setTimeout(() => {
        setCurrentStep(3)
      }, 2000)
    } else {
      toast.info(
        "UPI payment is best experienced on mobile devices. Please scan the QR code or use UPI ID on your mobile UPI app.",
      )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (currentStep === 2 && paymentMethod === "upi") {
      handleUpiPayment()
      return
    }
    if (
      currentStep === 2 &&
      paymentMethod === "card" &&
      (!formData.cardNumber || !formData.cardName || !formData.expiry || !formData.cvv)
    ) {
      toast.error("Please fill in all card details")
      return
    }

    if (currentStep < 2) {
      setCurrentStep(currentStep + 1)
      return
    }

    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderData = {
      orderNumber: `ORD-${Date.now()}`,
      orderDate: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      shippingAddress: {
        name: `${user?.firstName} ${user?.lastName}`,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        phone: formData.phone,
      },
      email: user?.email,
      subtotal: total,
      shipping: shipping,
      tax: tax,
      total: finalTotal,
      paymentMethod,
      deliveryMethod,
    }

    setIsProcessing(false)
    clearCart()
    toast.success("Order placed successfully!")
    router.push(`/order-confirmation?data=${encodeURIComponent(JSON.stringify(orderData))}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Add some items to proceed with checkout</p>
          <Button asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/cart" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>
        </Button>

        <div className="flex items-center justify-center gap-2 mb-8">
          <div className={`flex items-center gap-2 ${currentStep >= 1 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 1 ? "bg-primary text-primary-foreground" : "bg-muted"}`}
            >
              1
            </div>
            <span className="text-sm font-medium hidden sm:inline">Information</span>
          </div>
          <div className={`h-px w-12 ${currentStep >= 2 ? "bg-primary" : "bg-border"}`} />
          <div className={`flex items-center gap-2 ${currentStep >= 2 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 2 ? "bg-primary text-primary-foreground" : "bg-muted"}`}
            >
              2
            </div>
            <span className="text-sm font-medium hidden sm:inline">Payment</span>
          </div>
          <div className={`h-px w-12 ${currentStep >= 3 ? "bg-primary" : "bg-border"}`} />
          <div className={`flex items-center gap-2 ${currentStep >= 3 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 3 ? "bg-primary text-primary-foreground" : "bg-muted"}`}
            >
              3
            </div>
            <span className="text-sm font-medium hidden sm:inline">Confirm</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Step 1: Information */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">Delivery Information</h1>
                    <p className="text-sm text-muted-foreground">Enter your delivery details below</p>
                  </div>

                  <Card className="p-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium mb-1.5 block">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          value={`${user?.firstName || ""} ${user?.lastName || ""}`}
                          disabled
                          className="bg-muted"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-sm font-medium mb-1.5 block">
                          Email *
                        </Label>
                        <Input id="email" type="email" value={user?.email || ""} disabled className="bg-muted" />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium mb-1.5 block">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98989 87778"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <Separator className="my-4" />

                      <div>
                        <Label htmlFor="address" className="text-sm font-medium mb-1.5 block">
                          Street Address *
                        </Label>
                        <Input
                          id="address"
                          placeholder="House no, Building name, Street"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city" className="text-sm font-medium mb-1.5 block">
                            City *
                          </Label>
                          <Input
                            id="city"
                            placeholder="Mumbai"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="postalCode" className="text-sm font-medium mb-1.5 block">
                            PIN Code *
                          </Label>
                          <Input
                            id="postalCode"
                            placeholder="400001"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Delivery Method</h2>
                    <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="space-y-3">
                      <label
                        className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          deliveryMethod === "standard"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <RadioGroupItem value="standard" id="standard" className="mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Truck className="h-4 w-4 text-primary" />
                            <span className="font-semibold">Standard Delivery</span>
                            <span className="ml-auto text-sm font-semibold text-green-600">FREE</span>
                          </div>
                          <p className="text-sm text-muted-foreground">Delivery in 5-7 business days</p>
                        </div>
                      </label>

                      <label
                        className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          deliveryMethod === "express"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <RadioGroupItem value="express" id="express" className="mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Package className="h-4 w-4 text-primary" />
                            <span className="font-semibold">Express Delivery</span>
                            <span className="ml-auto text-sm font-semibold">₹99</span>
                          </div>
                          <p className="text-sm text-muted-foreground">Delivery in 2-3 business days</p>
                        </div>
                      </label>
                    </RadioGroup>
                  </Card>
                </div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">Payment Method</h1>
                    <p className="text-sm text-muted-foreground">Select your preferred payment option</p>
                  </div>

                  <Card className="p-6">
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                      <label htmlFor="upi" className="block cursor-pointer">
                        <div
                          className={`border-2 rounded-xl p-4 transition-all ${
                            paymentMethod === "upi"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <RadioGroupItem value="upi" id="upi" />
                            <Smartphone className="h-5 w-5 text-primary" />
                            <div className="flex-1">
                              <div className="font-semibold">UPI Payment</div>
                              <div className="text-xs text-muted-foreground">Pay using any UPI app</div>
                            </div>
                            <div className="flex gap-2">
                              <img src="/gpay.jpg" alt="GPay" className="h-6 w-6 rounded object-contain bg-white" />
                              <img
                                src="/phonepe.jpg"
                                alt="PhonePe"
                                className="h-6 w-6 rounded object-contain bg-white"
                              />
                              <img
                                src="/digital-wallet-app.png"
                                alt="Paytm"
                                className="h-6 w-6 rounded object-contain bg-white"
                              />
                            </div>
                          </div>
                          {paymentMethod === "upi" && (
                            <div
                              className="pt-3 border-t animate-in fade-in slide-in-from-top-2 duration-300"
                              onClick={(e) => e.preventDefault()}
                            >
                              <Label htmlFor="upiId" className="text-sm font-medium mb-1.5 block">
                                Enter UPI ID
                              </Label>
                              <Input
                                id="upiId"
                                placeholder="yourname@paytm"
                                value={formData.upiId}
                                onChange={handleInputChange}
                                required
                                onClick={(e) => e.stopPropagation()}
                              />
                              <p className="text-xs text-muted-foreground mt-2">
                                {isMobile
                                  ? "You will be redirected to your UPI app to complete payment"
                                  : "Please use your mobile device to complete UPI payment or scan the QR code"}
                              </p>
                            </div>
                          )}
                        </div>
                      </label>

                      <label htmlFor="card" className="block cursor-pointer">
                        <div
                          className={`border-2 rounded-xl p-4 transition-all ${
                            paymentMethod === "card"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <RadioGroupItem value="card" id="card" />
                            <CreditCard className="h-5 w-5 text-primary" />
                            <div className="flex-1">
                              <div className="font-semibold">Credit / Debit Card</div>
                              <div className="text-xs text-muted-foreground">All major cards accepted</div>
                            </div>
                            <div className="flex gap-2">
                              <img
                                src="/visa-application-process.png"
                                alt="Visa"
                                className="h-6 w-10 rounded object-contain bg-white"
                              />
                              <img
                                src="/mastercard-logo-abstract.png"
                                alt="Mastercard"
                                className="h-6 w-10 rounded object-contain bg-white"
                              />
                              <img src="/rupay.jpg" alt="RuPay" className="h-6 w-10 rounded object-contain bg-white" />
                            </div>
                          </div>
                          {paymentMethod === "card" && (
                            <div
                              className="pt-3 border-t space-y-3 animate-in fade-in slide-in-from-top-2 duration-300"
                              onClick={(e) => e.preventDefault()}
                            >
                              <div>
                                <Label htmlFor="cardNumber" className="text-sm font-medium mb-1.5 block">
                                  Card Number
                                </Label>
                                <Input
                                  id="cardNumber"
                                  placeholder="1234 5678 9012 3456"
                                  className="font-mono"
                                  maxLength={19}
                                  value={formData.cardNumber}
                                  onChange={handleInputChange}
                                  required
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                              <div>
                                <Label htmlFor="cardName" className="text-sm font-medium mb-1.5 block">
                                  Cardholder Name
                                </Label>
                                <Input
                                  id="cardName"
                                  placeholder="Name on card"
                                  className="uppercase"
                                  value={formData.cardName}
                                  onChange={handleInputChange}
                                  required
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <Label htmlFor="expiry" className="text-sm font-medium mb-1.5 block">
                                    Expiry (MM/YY)
                                  </Label>
                                  <Input
                                    id="expiry"
                                    placeholder="12/25"
                                    className="font-mono"
                                    value={formData.expiry}
                                    onChange={handleInputChange}
                                    required
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="cvv" className="text-sm font-medium mb-1.5 block">
                                    CVV
                                  </Label>
                                  <Input
                                    id="cvv"
                                    type="password"
                                    placeholder="123"
                                    className="font-mono"
                                    maxLength={3}
                                    value={formData.cvv}
                                    onChange={handleInputChange}
                                    required
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </label>

                      <label htmlFor="cod" className="block cursor-pointer">
                        <div
                          className={`border-2 rounded-xl p-4 transition-all ${
                            paymentMethod === "cod"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="cod" id="cod" />
                            <span className="text-2xl">💵</span>
                            <div className="flex-1">
                              <div className="font-semibold">Cash on Delivery</div>
                              <div className="text-xs text-muted-foreground">Pay when you receive</div>
                            </div>
                            <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full font-medium">
                              Available
                            </span>
                          </div>
                        </div>
                      </label>
                    </RadioGroup>

                    <div className="mt-6 p-4 bg-muted/50 rounded-lg flex items-start gap-3">
                      <ShieldCheck className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium mb-1">Secure Payment</p>
                        <p className="text-xs text-muted-foreground">
                          Your payment information is encrypted and secure. We never store your card details.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              <div className="flex gap-3">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                <Button type="submit" disabled={isProcessing} className="flex-1">
                  {isProcessing ? "Processing..." : currentStep === 2 ? `Pay ₹${finalTotal.toFixed(2)}` : "Continue"}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20 p-6">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden border flex-shrink-0">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold mt-1">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-medium">{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (18% GST)</span>
                    <span className="font-medium">₹{tax.toFixed(2)}</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
              </Card>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  )
}
