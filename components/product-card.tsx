'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    compare_at_price: number | null;
    is_new: boolean;
  };
  primaryImage: string | null;
  hoverImage: string | null;
}

export function ProductCard({
  product,
  primaryImage,
  hoverImage,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: primaryImage,
      slug: product.slug,
    });
  };

  return (
    <Link href={`/product/${product.slug}`} className="group">
      <div className="space-y-4">
        <div
          className="relative aspect-square bg-secondary overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {primaryImage && (
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className={`object-cover transition-opacity duration-500 ${
                isHovered && hoverImage ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}
          {hoverImage && (
            <Image
              src={hoverImage}
              alt={product.name}
              fill
              className={`object-cover absolute inset-0 transition-opacity duration-500 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {product.is_new && (
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-1 text-xs uppercase tracking-[0.2em]">
              New
            </div>
          )}

          <div
            className={`absolute inset-0 flex items-end justify-center p-6 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Button
              onClick={handleAddToCart}
              className="w-full"
              size="sm"
            >
              Add to Bag
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-primary font-medium">
              {formatCurrency(product.price)}
            </span>
            {product.compare_at_price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.compare_at_price)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}