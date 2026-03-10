'use client';

import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function CartSheet() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, itemCount } =
    useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/80 z-40"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border z-50 flex flex-col">
        <div className="flex items-center justify-between p-8 border-b border-border">
          <h2 className="text-xl font-playfair uppercase tracking-[0.3em]">
            Shopping Bag
          </h2>
          <button
            onClick={closeCart}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 opacity-20 mb-6" />
              <p className="text-muted-foreground">Your bag is empty</p>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.id} className="flex gap-6">
                  {item.image && (
                    <Link href={`/product/${item.slug}`} onClick={closeCart}>
                      <div className="relative w-24 h-24 bg-secondary flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>
                  )}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <h3 className="font-medium mb-1">{item.name}</h3>
                    </Link>
                    <p className="text-sm text-primary mb-3">
                      {formatCurrency(item.price)}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-2 hover:bg-secondary transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-4 text-sm">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-2 hover:bg-secondary transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-8 space-y-6">
            <div className="flex justify-between text-lg">
              <span className="uppercase tracking-wider">Subtotal</span>
              <span className="font-playfair">{formatCurrency(subtotal)}</span>
            </div>
            <Button asChild className="w-full">
              <Link href="/checkout" onClick={closeCart}>
                Proceed to Checkout
              </Link>
            </Button>
          </div>
        )}
      </div>
    </>
  );
}