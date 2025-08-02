'use client';

import { useCart } from '@/contexts/CartContext';
import { Button } from './ui/button';
import { SheetContent, SheetHeader, SheetTitle, SheetFooter } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import Image from 'next/image';
import { Input } from './ui/input';
import { Trash2 } from 'lucide-react';
import { Separator } from './ui/separator';

export function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Shopping Cart</SheetTitle>
      </SheetHeader>
      <div className="flex-1 overflow-y-auto">
        {cartItems.length > 0 ? (
          <ScrollArea className="h-full pr-6">
            <div className="flex flex-col gap-4 py-4">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={80}
                    height={80}
                    className="rounded-md"
                    data-ai-hint={`${product.name.split(' ').slice(0, 2).join(' ')}`}
                  />
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => updateQuantity(product.id, parseInt(e.target.value))}
                        className="h-8 w-16"
                      />
                       <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeFromCart(product.id)}>
                         <Trash2 className="h-4 w-4 text-muted-foreground"/>
                       </Button>
                    </div>
                  </div>
                  <p className="font-semibold">${(product.price * quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-lg font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some items to get started!</p>
          </div>
        )}
      </div>
      {cartItems.length > 0 && (
        <SheetFooter className="px-6 py-4 bg-background border-t">
            <div className='w-full space-y-4'>
                <div className="flex justify-between text-lg font-semibold">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <Button className="w-full" size="lg">Proceed to Checkout</Button>
                <Button variant="outline" className="w-full" onClick={clearCart}>Clear Cart</Button>
            </div>
        </SheetFooter>
      )}
    </SheetContent>
  );
}
