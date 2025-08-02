'use client';

import Link from 'next/link';
import { ShoppingBag, Search, Leaf, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserNav } from './UserNav';
import { useCart } from '@/contexts/CartContext';
import { Cart } from './Cart';
import { Sheet, SheetTrigger, SheetContent } from './ui/sheet';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';


export function Header() {
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-6">
        <div className="mr-4 items-center gap-4 hidden sm:flex">
          <Link href="/" className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg hidden sm:inline-block">Green Grocer</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
                placeholder="Search products..." 
                className="pl-10" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="ml-4 hidden items-center justify-end gap-2 sm:flex">
          <UserNav />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                    {cartCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <Cart />
          </Sheet>
        </div>

        <div className="ml-4 sm:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b pb-4">
                  <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <Leaf className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline text-lg">Green Grocer</span>
                  </Link>
                </div>
                <nav className="mt-8 flex-grow flex flex-col gap-4">
                  {!isAuthenticated ? (
                    <>
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground hover:text-primary transition-colors">Login</Link>
                      <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground hover:text-primary transition-colors">Register</Link>
                    </>
                  ) : (
                     <div className="text-lg font-medium text-foreground">
                       <UserNav />
                     </div>
                  )}
                   <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-lg font-medium">
                            <ShoppingBag className="mr-2 h-5 w-5" />
                            Cart ({cartCount})
                        </Button>
                    </SheetTrigger>
                    <Cart />
                </Sheet>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
