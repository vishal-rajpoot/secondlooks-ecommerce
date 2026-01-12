import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, Heart, TrendingUp, Users } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Careers at REVERIE</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Join our team and help shape the future of sustainable luxury fashion.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <Heart className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Passion for Luxury</h3>
            <p className="text-muted-foreground leading-relaxed">
              Work with iconic brands and exquisite pieces that tell stories of craftsmanship and elegance.
            </p>
          </Card>

          <Card className="p-6">
            <TrendingUp className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Growth Opportunities</h3>
            <p className="text-muted-foreground leading-relaxed">
              Develop your skills and advance your career in the growing luxury resale industry.
            </p>
          </Card>

          <Card className="p-6">
            <Users className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Collaborative Culture</h3>
            <p className="text-muted-foreground leading-relaxed">
              Join a team of passionate professionals who value creativity, integrity, and excellence.
            </p>
          </Card>

          <Card className="p-6">
            <Briefcase className="w-12 h-12 mb-4 text-primary" />
            <h3 className="text-xl font-semibold mb-3">Meaningful Work</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Contribute to sustainable fashion and make a positive environmental impact every day.
            </p>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">Current Openings</h2>

          <div className="space-y-6">
            <div className="pb-6 border-b">
              <h3 className="text-xl font-semibold mb-2">Luxury Authentication Specialist</h3>
              <p className="text-sm text-muted-foreground mb-4">Full-time • Mumbai</p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We're seeking an experienced authentication expert to verify luxury watches, handbags, and accessories.
                Ideal candidate has 3+ years of experience with luxury brands.
              </p>
              <Link href="/contact">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </div>

            <div className="pb-6 border-b">
              <h3 className="text-xl font-semibold mb-2">Customer Service Representative</h3>
              <p className="text-sm text-muted-foreground mb-4">Full-time • Mumbai</p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Join our customer service team to provide exceptional support to our luxury clientele. Excellent
                communication skills and passion for fashion required.
              </p>
              <Link href="/contact">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </div>

            <div className="pb-6 border-b">
              <h3 className="text-xl font-semibold mb-2">Digital Marketing Manager</h3>
              <p className="text-sm text-muted-foreground mb-4">Full-time • Mumbai / Remote</p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Lead our digital marketing strategy across social media, email, and content marketing. 2+ years of
                experience in e-commerce or luxury retail preferred.
              </p>
              <Link href="/contact">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Product Photographer</h3>
              <p className="text-sm text-muted-foreground mb-4">Part-time • Mumbai</p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Capture stunning images of luxury accessories for our online store. Portfolio showcasing product
                photography required.
              </p>
              <Link href="/contact">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </div>
          </div>
        </Card>

        <Card className="p-8 bg-muted/50">
          <h2 className="text-2xl font-serif mb-4">Don't See Your Role?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            We're always looking for talented individuals to join our team. Send us your resume and tell us why you'd be
            a great fit for REVERIE.
          </p>
          <Link href="/contact">
            <Button>Get in Touch</Button>
          </Link>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
