import { Card } from "@/components/ui/card"
import { Shield, Award, Eye, CheckCircle2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AuthenticityPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Authenticity Guarantee</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Your trust is our priority. Every item is 100% authentic, guaranteed.
        </p>

        <Card className="p-8 mb-12 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-4">
            <Shield className="w-12 h-12 text-primary shrink-0" />
            <div>
              <h2 className="text-2xl font-serif mb-4">Our Commitment</h2>
              <p className="text-muted-foreground leading-relaxed">
                At REVERIE, we guarantee that every luxury accessory in our collection is 100% authentic. We partner
                with certified authentication experts and use industry-leading verification processes to ensure you
                receive only genuine products.
              </p>
            </div>
          </div>
        </Card>

        <h2 className="text-3xl font-serif mb-8">Our Authentication Process</h2>

        <div className="space-y-6 mb-12">
          <Card className="p-6">
            <div className="flex gap-4">
              <Eye className="w-8 h-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-3">1. Visual Inspection</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our experts examine every detail including logos, serial numbers, stitching, hardware, and materials
                  using specialized equipment and years of experience.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex gap-4">
              <CheckCircle2 className="w-8 h-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-3">2. Material Analysis</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We verify the quality and composition of materials, from precious metals and gemstones to leather and
                  fabrics, ensuring they match the brand's specifications.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex gap-4">
              <Award className="w-8 h-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-3">3. Documentation Verification</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We cross-reference serial numbers, production codes, and any accompanying documentation with brand
                  databases and historical records.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex gap-4">
              <Shield className="w-8 h-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-3">4. Expert Certification</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Each item receives a certificate of authenticity from our certified experts, providing you with
                  complete peace of mind.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif mb-6">What You Receive</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground leading-relaxed">
                Certificate of Authenticity with unique verification code
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground leading-relaxed">
                Detailed condition report with high-resolution photographs
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground leading-relaxed">
                Original packaging and accessories when available
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground leading-relaxed">Lifetime authenticity guarantee</span>
            </li>
          </ul>
        </Card>

        <Card className="p-8 bg-muted/50">
          <h2 className="text-2xl font-serif mb-4">Questions About Authenticity?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            If you have any concerns or questions about the authenticity of any item, our experts are here to help.
            Contact us anytime for detailed information about our authentication process.
          </p>
          <p className="text-sm text-muted-foreground">Email: secondlook2727@gmail.com | Phone: +91 8369536759</p>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
