import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import OrderConfirmationContent from "./order-confirmation-content"

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Suspense
        fallback={
          <div className="container mx-auto px-4 py-16 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading order details...</p>
          </div>
        }
      >
        <OrderConfirmationContent />
      </Suspense>
      <Footer />
    </div>
  )
}
