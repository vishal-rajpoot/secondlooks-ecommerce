import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Frequently Asked Questions</h1>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          Find answers to common questions about our products and services.
        </p>

        <Card className="p-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Are all your products 100% authentic?</AccordionTrigger>
              <AccordionContent>
                Yes, absolutely. Every item in our collection undergoes rigorous authentication by certified experts. We
                guarantee 100% authenticity on all luxury accessories and provide detailed documentation with each
                purchase.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>What is your return policy?</AccordionTrigger>
              <AccordionContent>
                We offer a 7-day return policy from the date of delivery. Items must be returned in the same condition
                as received, with all original packaging and documentation. Please visit our Returns & Exchanges page
                for detailed information.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>How do you determine the condition of items?</AccordionTrigger>
              <AccordionContent>
                We use a detailed grading system: Excellent (minimal signs of use), Very Good (light wear), Good
                (visible signs of use), and Fair (significant wear). Each product listing includes high-resolution
                photos and detailed condition notes.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Do you offer shipping insurance?</AccordionTrigger>
              <AccordionContent>
                Yes, all shipments are fully insured and tracked. We use secure packaging and trusted courier services
                to ensure your luxury items arrive safely. You'll receive tracking information once your order ships.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>Can I sell my luxury items to you?</AccordionTrigger>
              <AccordionContent>
                We're always looking to acquire authenticated luxury accessories. Visit our "Sell With Us" page to learn
                about our consignment process and get a quote for your items.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>How long does shipping take?</AccordionTrigger>
              <AccordionContent>
                For domestic orders within India, delivery typically takes 3-5 business days. International shipping is
                available and takes 7-14 business days depending on the destination. Express shipping options are
                available at checkout.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger>Do you offer warranties on watches?</AccordionTrigger>
              <AccordionContent>
                Yes, all watches come with a 6-month warranty covering mechanical issues. This does not cover normal
                wear and tear, water damage, or cosmetic damage. We recommend regular servicing for optimal performance.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger>Can I visit your physical store?</AccordionTrigger>
              <AccordionContent>
                Yes! We welcome visitors to our showroom at Shop No. 4, Neeyog Square Mall, Ghatkopar East, Mumbai. We
                recommend calling ahead to schedule an appointment for personalized service.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9">
              <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
              <AccordionContent>
                We accept all major credit and debit cards, UPI payments, net banking, and digital wallets. All
                transactions are secured with industry-standard encryption for your safety.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10">
              <AccordionTrigger>How do I track my order?</AccordionTrigger>
              <AccordionContent>
                Once your order ships, you'll receive an email with tracking information. You can also track your order
                by visiting our "Track Your Order" page and entering your order number and email address.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
