import { Card } from "@/components/ui/card"
import { Shield, Heart, Recycle, Award } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">About REVERIE</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Where luxury meets sustainability, and every piece tells a story worth sharing.
        </p>

        <div className="prose prose-lg max-w-none mb-16">
          <p className="leading-relaxed">
            Founded with a passion for timeless elegance and sustainable fashion, REVERIE is your trusted destination
            for authenticated pre-loved luxury accessories. We believe that luxury should be accessible, sustainable,
            and genuine.
          </p>
          <p className="leading-relaxed mt-6">
            Each piece in our collection is carefully selected, authenticated by experts, and presented with complete
            transparency. From iconic watches to designer handbags, we curate only the finest accessories that stand the
            test of time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Card className="p-6">
            <Shield className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">100% Authenticated</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every item undergoes rigorous authentication by certified experts to ensure absolute genuineness.
            </p>
          </Card>

          <Card className="p-6">
            <Heart className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Quality Assured</h3>
            <p className="text-muted-foreground leading-relaxed">
              We meticulously inspect each piece for condition and quality before it reaches you.
            </p>
          </Card>

          <Card className="p-6">
            <Recycle className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Sustainable Luxury</h3>
            <p className="text-muted-foreground leading-relaxed">
              By giving luxury items a second life, we contribute to a more sustainable fashion ecosystem.
            </p>
          </Card>

          <Card className="p-6">
            <Award className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Expert Curation</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our team of luxury experts carefully selects each piece to ensure exceptional quality.
            </p>
          </Card>
        </div>

        <div className="bg-muted/50 p-8 rounded-lg">
          <h2 className="text-2xl font-serif mb-4">Our Location</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Visit our showroom to experience our collection in person:
          </p>
          <p className="font-medium">
            Shop No. 4, Neeyog Square Mall, B Wing
            <br />
            Patel Chowk, R B Mehta Marg
            <br />
            Ghatkopar East, Mumbai 400077
            <br />
            Maharashtra, India
            <br />
            <span className="font-semibold mt-2 inline-block">GST: 27OVCPK7808D1ZA</span>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
