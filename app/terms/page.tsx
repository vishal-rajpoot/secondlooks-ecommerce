import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Terms & Conditions</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 2025</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-serif mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If
              you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">2. Product Authenticity</h2>
            <p className="text-muted-foreground leading-relaxed">
              All products sold on REVERIE are guaranteed to be 100% authentic. We stand behind this guarantee with our
              comprehensive authentication process and lifetime authenticity guarantee.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">3. Pricing and Payment</h2>
            <p className="text-muted-foreground leading-relaxed">
              All prices are listed in Indian Rupees (INR) and are subject to change without notice. Payment must be
              received in full before items are shipped. We accept major credit cards, debit cards, and other payment
              methods as indicated at checkout.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">4. Product Condition</h2>
            <p className="text-muted-foreground leading-relaxed">
              All items are pre-owned unless otherwise stated. We provide detailed condition descriptions and
              photographs for each item. Please review the condition carefully before making a purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">5. Returns and Refunds</h2>
            <p className="text-muted-foreground leading-relaxed">
              We offer a 7-day return policy from the date of delivery. Please refer to our Returns & Exchanges page for
              complete details on eligibility and the return process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">6. Shipping</h2>
            <p className="text-muted-foreground leading-relaxed">
              Shipping times and costs vary depending on your location and the shipping method selected. All shipments
              are fully insured and tracked. Risk of loss passes to you upon delivery.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              All content on this website, including text, images, logos, and designs, is the property of REVERIE or its
              content suppliers and is protected by intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              REVERIE shall not be liable for any indirect, incidental, special, or consequential damages arising from
              your use of our website or products. Our total liability shall not exceed the purchase price of the item
              in question.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">9. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction
              of the courts in Mumbai, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">10. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting
              to the website. Your continued use of the website constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">11. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions about these Terms and Conditions, please contact us at:
            </p>
            <p className="text-muted-foreground mt-4">
              Email: secondlook2727@gmail.com
              <br />
              Phone: +91 8369536759
              <br />
              Address: Shop No. 4, Neeyog Square Mall, Ghatkopar East, Mumbai 400077
              <br />
              GST: 27OVCPK7808D1ZA
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}
