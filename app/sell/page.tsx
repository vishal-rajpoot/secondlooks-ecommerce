import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { DollarSign, ShieldCheck, Clock, Star } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function SellPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Sell With Us</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Turn your luxury accessories into cash. We make selling simple, secure, and rewarding.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <DollarSign className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Competitive Pricing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Get top market value for your luxury items with our transparent pricing model.
            </p>
          </Card>

          <Card className="p-6">
            <Clock className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Quick Process</h3>
            <p className="text-muted-foreground leading-relaxed">
              From submission to payment, our streamlined process takes just 3-5 business days.
            </p>
          </Card>

          <Card className="p-6">
            <ShieldCheck className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Safe & Secure</h3>
            <p className="text-muted-foreground leading-relaxed">
              Fully insured shipping and secure transactions protect your valuable items.
            </p>
          </Card>

          <Card className="p-6">
            <Star className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Expert Service</h3>
            <p className="text-muted-foreground leading-relaxed">
              Work with luxury experts who understand the true value of your items.
            </p>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">How It Works</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-2">Submit Your Item</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Fill out the form below with details about your luxury accessory. Include photos if available.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-2">Get a Quote</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our experts will evaluate your item and provide a competitive offer within 24-48 hours.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-2">Ship Your Item</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Accept our offer and we'll send you a prepaid, insured shipping label.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold mb-2">Get Paid</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Once we authenticate and inspect your item, payment is processed within 1-2 business days.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-serif mb-6">Request a Quote</h2>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sell-name">Your Name</Label>
                <Input id="sell-name" placeholder="Full name" />
              </div>
              <div>
                <Label htmlFor="sell-email">Email</Label>
                <Input id="sell-email" type="email" placeholder="your@email.com" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sell-phone">Phone</Label>
                <Input id="sell-phone" type="tel" placeholder="+91 98765 43210" />
              </div>
              <div>
                <Label htmlFor="sell-category">Item Category</Label>
                <Input id="sell-category" placeholder="Watch, Handbag, Jewelry, etc." />
              </div>
            </div>

            <div>
              <Label htmlFor="sell-brand">Brand</Label>
              <Input id="sell-brand" placeholder="Rolex, Hermès, Cartier, etc." />
            </div>

            <div>
              <Label htmlFor="sell-model">Model / Description</Label>
              <Input id="sell-model" placeholder="Model name and any relevant details" />
            </div>

            <div>
              <Label htmlFor="sell-condition">Condition</Label>
              <Input id="sell-condition" placeholder="Excellent, Very Good, Good, Fair" />
            </div>

            <div>
              <Label htmlFor="sell-details">Additional Details</Label>
              <Textarea
                id="sell-details"
                placeholder="Include information about purchase date, original packaging, papers, condition notes, etc."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="sell-photos">Photo URLs (optional)</Label>
              <Input id="sell-photos" placeholder="Link to photos of your item" />
              <p className="text-xs text-muted-foreground mt-1">
                Upload photos to Google Drive or Dropbox and paste the link here
              </p>
            </div>

            <Button className="w-full" size="lg">
              Submit for Quote
            </Button>
          </form>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
