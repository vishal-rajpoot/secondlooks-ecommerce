"use client"

import type React from "react"

import Link from "next/link"
import { ShoppingBag, User, Search, Menu, Heart, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { itemCount } = useCart()
  const { itemCount: wishlistCount } = useWishlist()
  const { user, isAuthenticated, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setShowSearch(false)
      setSearchQuery("")
      setMobileMenuOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex h-14 items-center justify-between sm:h-16 md:h-20">
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] sm:w-[380px] p-0 overflow-y-auto">
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="p-6 border-b bg-muted/50">
                  <h2 className="text-2xl font-serif tracking-tight">SECONDLOOK</h2>
                  <p className="text-sm text-muted-foreground mt-1">Quality secondhand, first-rate prices</p>
                </div>

                {/* Search Bar */}
                <div className="p-4 border-b">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </form>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-2 p-4 border-b bg-muted/30">
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="relative">
                      <Heart className="h-5 w-5" />
                      {wishlistCount > 0 && (
                        <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                          {wishlistCount}
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs font-medium">Wishlist</span>
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="relative">
                      <ShoppingBag className="h-5 w-5" />
                      {itemCount > 0 && (
                        <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                          {itemCount}
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs font-medium">Cart</span>
                  </Link>
                  {isAuthenticated ? (
                    <button
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors"
                    >
                      <LogOut className="h-5 w-5" />
                      <span className="text-xs font-medium">Logout</span>
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors"
                    >
                      <User className="h-5 w-5" />
                      <span className="text-xs font-medium">Login</span>
                    </Link>
                  )}
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col flex-1 overflow-y-auto">
                  <div className="p-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Categories
                    </p>
                    <div className="space-y-1">
                      <Link
                        href="/shop"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <ShoppingBag className="h-4 w-4" />
                        </div>
                        <span className="font-medium">Shop All</span>
                      </Link>
                      <Link
                        href="/shop?category=electronics"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <span className="text-xs">📱</span>
                        </div>
                        <span className="font-medium">Electronics</span>
                      </Link>
                      <Link
                        href="/shop?category=stationery"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center">
                          <span className="text-xs">✏️</span>
                        </div>
                        <span className="font-medium">Stationery</span>
                      </Link>
                      <Link
                        href="/shop?category=apparel"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="h-8 w-8 rounded-full bg-pink-500/10 flex items-center justify-center">
                          <span className="text-xs">👕</span>
                        </div>
                        <span className="font-medium">Apparel</span>
                      </Link>
                      <Link
                        href="/shop?category=components"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                          <span className="text-xs">🔧</span>
                        </div>
                        <span className="font-medium">Components</span>
                      </Link>
                    </div>
                  </div>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t bg-muted/50">
                  <p className="text-xs text-muted-foreground text-center">Quality secondhand, first-rate prices</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center flex-1 md:flex-initial justify-center md:justify-start">
            <span className="text-xl sm:text-2xl md:text-3xl font-serif tracking-tight">SECONDLOOK</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            <Link
              href="/shop"
              className="text-xs xl:text-sm uppercase tracking-wider hover:text-accent transition-colors whitespace-nowrap"
            >
              Shop All
            </Link>
            <Link
              href="/shop?category=electronics"
              className="text-xs xl:text-sm uppercase tracking-wider hover:text-accent transition-colors whitespace-nowrap"
            >
              Electronics
            </Link>
            <Link
              href="/shop?category=stationery"
              className="text-xs xl:text-sm uppercase tracking-wider hover:text-accent transition-colors whitespace-nowrap"
            >
              Stationery
            </Link>
            <Link
              href="/shop?category=apparel"
              className="text-xs xl:text-sm uppercase tracking-wider hover:text-accent transition-colors whitespace-nowrap"
            >
              Apparel
            </Link>
            <Link
              href="/shop?category=components"
              className="text-xs xl:text-sm uppercase tracking-wider hover:text-accent transition-colors whitespace-nowrap"
            >
              Components
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSearch(!showSearch)}
              className="hidden lg:flex h-9 w-9 md:h-10 md:w-10"
            >
              <Search className="h-4 w-4 md:h-5 md:w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative h-9 w-9 sm:h-10 sm:w-10" asChild>
              <Link href="/wishlist">
                <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 min-w-4 p-0 flex items-center justify-center text-[9px] sm:text-[10px]">
                    {wishlistCount}
                  </Badge>
                )}
              </Link>
            </Button>
            {isAuthenticated ? (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="hidden lg:flex gap-2 h-9 md:h-10">
                      <User className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm max-w-[80px] xl:max-w-none truncate">{user?.firstName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 sm:h-10 sm:w-10">
                      <User className="h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild className="h-9 text-xs md:text-sm">
                  <Link href="/login">Login</Link>
                </Button>
                <Button size="sm" asChild className="h-9 text-xs md:text-sm">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}
            <Button variant="ghost" size="icon" className="relative h-9 w-9 sm:h-10 sm:w-10" asChild>
              <Link href="/cart">
                <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 min-w-4 p-0 flex items-center justify-center text-[9px] sm:text-[10px]">
                    {itemCount}
                  </Badge>
                )}
              </Link>
            </Button>
          </div>
        </div>
        {showSearch && (
          <div className="pb-3 sm:pb-4 animate-in slide-in-from-top-2">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto px-2 sm:px-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  autoFocus
                />
              </div>
            </form>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
