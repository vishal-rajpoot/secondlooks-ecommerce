import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            We're here to help. Reach out to us for any questions or concerns.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h2 className="text-2xl font-serif mb-6">Get in Touch</h2>
              <Card className="p-6">
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your full name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help?" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us more..." rows={4} />
                  </div>
                  <Button className="w-full">Send Message</Button>
                </form>
              </Card>
            </div>

            <div>
              <h2 className="text-2xl font-serif mb-6">Contact Information</h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Visit Us</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Shop No. 4, Neeyog Square Mall, B Wing
                        <br />
                        Patel Chowk, R B Mehta Marg
                        <br />
                        Ghatkopar East, Mumbai 400077
                        <br />
                        Maharashtra, India
                        <br />
                        <span className="font-semibold mt-1 inline-block">GST: 27OVCPK7808D1ZA</span>
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Call Us</h3>
                      <a href="tel:+918369536759" className="text-sm text-muted-foreground hover:text-foreground">
                        +91 8369536759
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex gap-4">
                    <Mail className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Email Us</h3>
                      <a
                        href="mailto:secondlook2727@gmail.com"
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        secondlook2727@gmail.com
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Business Hours</h3>
                      <p className="text-sm text-muted-foreground">
                        Monday - Saturday: 11:00 AM - 8:00 PM
                        <br />
                        Sunday: 12:00 PM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
