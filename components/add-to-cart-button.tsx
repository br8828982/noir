'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { useCart } from '@/contexts/cart-context';
import { Product } from '@/types';
import { ShoppingBag } from 'lucide-react';

interface AddToCartButtonProps {
  product: Product;
  primaryImage?: string;
}

export function AddToCartButton({ product, primaryImage }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity, primaryImage);
  };

  const isOutOfStock = product.stock_quantity <= 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center border border-border">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-3 hover:bg-secondary transition-colors"
            disabled={isOutOfStock}
          >
            -
          </button>
          <span className="px-6 py-3 border-x border-border min-w-[60px] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-3 hover:bg-secondary transition-colors"
            disabled={isOutOfStock}
          >
            +
          </button>
        </div>

        <Button
          onClick={handleAddToCart}
          className="flex-1"
          size="lg"
          disabled={isOutOfStock}
        >
          <ShoppingBag className="mr-2 h-5 w-5" />
          {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
        </Button>
      </div>

      {!isOutOfStock && product.stock_quantity <= 5 && (
        <p className="text-sm text-primary">
          Only {product.stock_quantity} left in stock
        </p>
      )}
    </div>
  );
}