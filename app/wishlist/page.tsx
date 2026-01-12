"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/contexts/wishlist-context"
import { useCart } from "@/contexts/cart-context"
import { Trash2, ShoppingBag, Heart } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function WishlistPage() {
  const { items, removeItem } = useWishlist()
  const { addItem } = useCart()

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      condition: item.condition,
      image: item.image,
      reference: `REF-${item.id.toString().padStart(6, "0")}`,
    })
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-serif mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">
              {items.length} {items.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                <Heart className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-serif mb-4">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-8">Start adding your favorite items to your wishlist</p>
              <Button asChild>
                <Link href="/shop">Browse Products</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group relative border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <Link href={`/product/${item.id}`} className="block">
                    <div className="aspect-square relative overflow-hidden bg-muted">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  <div className="p-4">
                    <div className="mb-2">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{item.brand}</span>
                    </div>
                    <Link href={`/product/${item.id}`}>
                      <h3 className="font-medium mb-2 hover:text-accent transition-colors line-clamp-2">{item.name}</h3>
                    </Link>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg font-semibold">₹{item.price}</span>
                      <span className="text-xs px-2 py-1 bg-muted rounded">{item.condition}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => handleAddToCart(item)} className="flex-1" size="sm">
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button onClick={() => removeItem(item.id)} variant="outline" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
