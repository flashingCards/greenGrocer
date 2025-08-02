'use client';

import Link from 'next/link';
import { ShoppingBag, Search, Leaf, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserNav } from './UserNav';
import { useCart } from '@/contexts/CartContext';
import { Cart } from './Cart';
import { Sheet, SheetTrigger, SheetContent, SheetClose } from './ui/sheet';
import { useState } from 'react';

export function Header() {
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">Green Grocer</span>
            </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-10" />
          </div>
        </div>
        <div className="hidden sm:flex items-center justify-end gap-2">
            <UserNav />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <Cart />
            </Sheet>
        </div>
        <div className="sm:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between border-b pb-4">
                         <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                            <Leaf className="h-6 w-6 text-primary" />
                            <span className="font-bold font-headline text-lg">Green Grocer</span>
                        </Link>
                        <SheetClose asChild>
                             <Button variant="ghost" size="icon">
                                <X className="h-5 w-5" />
                             </Button>
                        </SheetClose>
                    </div>
                    <nav className="flex-grow mt-8 flex flex-col gap-4">
                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary transition-colors">Login</Link>
                        <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary transition-colors">Register</Link>
                    </nav>
                     <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-lg">
                                <ShoppingBag className="mr-2 h-5 w-5" />
                                Cart ({cartCount})
                            </Button>
                        </SheetTrigger>
                        <Cart />
                    </Sheet>
                </div>
              </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
