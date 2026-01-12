import { Card } from "@/components/ui/card"
import { Leaf, Recycle, Heart, Users } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Sustainability</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Luxury with a conscience. Fashion that's kind to our planet.
        </p>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="leading-relaxed">
            At REVERIE, we believe that true luxury extends beyond beautiful products—it encompasses responsibility to
            our planet and future generations. By giving pre-loved luxury items a second life, we're contributing to a
            more sustainable fashion ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <Recycle className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Circular Fashion</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every pre-loved item we sell reduces the demand for new production, minimizing environmental impact and
              waste.
            </p>
          </Card>

          <Card className="p-6">
            <Leaf className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Reduced Carbon Footprint</h3>
            <p className="text-muted-foreground leading-relaxed">
              Choosing pre-owned luxury dramatically reduces carbon emissions compared to manufacturing new items.
            </p>
          </Card>

          <Card className="p-6">
            <Heart className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Quality Over Quantity</h3>
            <p className="text-muted-foreground leading-relaxed">
              We celebrate timeless pieces built to last, encouraging mindful consumption and long-term value.
            </p>
          </Card>

          <Card className="p-6">
            <Users className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Community Impact</h3>
            <p className="text-muted-foreground leading-relaxed">
              We support local artisans for repairs and restoration, creating sustainable employment opportunities.
            </p>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">Our Sustainable Practices</h2>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary">•</span>
              <span className="leading-relaxed">
                <strong className="text-foreground">Eco-Friendly Packaging:</strong> We use recycled and biodegradable
                materials for all shipments
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">•</span>
              <span className="leading-relaxed">
                <strong className="text-foreground">Professional Restoration:</strong> Expert cleaning and repair to
                extend the life of each piece
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">•</span>
              <span className="leading-relaxed">
                <strong className="text-foreground">Waste Reduction:</strong> All packaging materials are reused or
                recycled whenever possible
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">•</span>
              <span className="leading-relaxed">
                <strong className="text-foreground">Carbon Neutral Shipping:</strong> We offset emissions from all
                deliveries through verified programs
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">•</span>
              <span className="leading-relaxed">
                <strong className="text-foreground">Education & Awareness:</strong> Promoting the benefits of
                sustainable luxury fashion
              </span>
            </li>
          </ul>
        </Card>

        <Card className="p-8 bg-primary/5 border-primary/20">
          <h2 className="text-2xl font-serif mb-4">Join the Movement</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Every purchase you make with REVERIE is a vote for sustainable fashion. Together, we're proving that luxury
            and environmental responsibility can go hand in hand. By choosing pre-loved, you're not just getting a
            beautiful accessory—you're making a positive impact on our planet.
          </p>
          <p className="text-sm text-muted-foreground italic">
            "The most sustainable item is the one that already exists."
          </p>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
