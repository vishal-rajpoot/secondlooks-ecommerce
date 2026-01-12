import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Returns & Exchanges</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          We want you to love your purchase. If you're not satisfied, we're here to help.
        </p>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">7-Day Return Policy</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We offer a 7-day return period from the date of delivery. Items must be returned in their original condition
            with all packaging, accessories, and documentation.
          </p>

          <h3 className="text-xl font-semibold mb-4">Eligible for Return:</h3>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
            <li>Item received is significantly different from description</li>
            <li>Item received is damaged during shipping</li>
            <li>Wrong item received</li>
            <li>Authenticity concerns (subject to verification)</li>
          </ul>

          <h3 className="text-xl font-semibold mb-4">Not Eligible for Return:</h3>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
            <li>Items showing signs of wear or use</li>
            <li>Items without original packaging or documentation</li>
            <li>Items damaged due to mishandling after delivery</li>
            <li>Final sale or clearance items (marked as such)</li>
          </ul>
        </Card>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">How to Initiate a Return</h2>
          <div className="space-y-4 text-muted-foreground">
            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Contact Us</h3>
                <p className="leading-relaxed">
                  Email us at secondlook2727@gmail.com or call +91 8369536759 within 7 days of delivery.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Get Authorization</h3>
                <p className="leading-relaxed">
                  Our team will review your request and provide a Return Authorization Number (RAN).
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Pack & Ship</h3>
                <p className="leading-relaxed">
                  Carefully package the item with all original materials and ship to our returns address.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Get Refund</h3>
                <p className="leading-relaxed">
                  Once we receive and inspect the item, your refund will be processed within 5-7 business days.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">Exchanges</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Due to the unique nature of pre-loved luxury items, we do not offer direct exchanges. If you'd like a
            different item, please return your original purchase for a refund and place a new order.
          </p>
        </Card>

        <Card className="p-8 bg-muted/50">
          <h2 className="text-2xl font-serif mb-4">Need Help?</h2>
          <p className="text-muted-foreground mb-6">
            Our customer service team is here to assist you with any questions about returns or exchanges.
          </p>
          <Link href="/contact">
            <Button>Contact Customer Service</Button>
          </Link>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
