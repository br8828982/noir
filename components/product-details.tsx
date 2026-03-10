'use client';

import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';

interface ProductDetailsProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    compare_at_price: number | null;
    material: string | null;
    dimensions: string | null;
    weight: string | null;
    stock_quantity: number;
    categories: { name: string; slug: string } | null;
    product_images: { url: string }[];
  };
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    const primaryImage = product.product_images?.[0]?.url || null;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: primaryImage,
      slug: product.slug,
    });
  };

  return (
    <div className="space-y-8">
      {product.categories && (
        <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          <Link
            href={`/category/${product.categories.slug}`}
            className="hover:text-primary transition-colors"
          >
            {product.categories.name}
          </Link>
        </div>
      )}

      <div>
        <h1 className="text-3xl md:text-4xl font-playfair mb-4">
          {product.name}
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-2xl text-primary font-medium">
            {formatCurrency(product.price)}
          </span>
          {product.compare_at_price && (
            <span className="text-lg text-muted-foreground line-through">
              {formatCurrency(product.compare_at_price)}
            </span>
          )}
        </div>
      </div>

      {product.description && (
        <div className="prose prose-invert max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>
      )}

      <div className="space-y-4 py-8 border-y border-border">
        {product.material && (
          <div className="flex justify-between">
            <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Material
            </span>
            <span className="text-sm">{product.material}</span>
          </div>
        )}
        {product.dimensions && (
          <div className="flex justify-between">
            <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Dimensions
            </span>
            <span className="text-sm">{product.dimensions}</span>
          </div>
        )}
        {product.weight && (
          <div className="flex justify-between">
            <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Weight
            </span>
            <span className="text-sm">{product.weight}</span>
          </div>
        )}
      </div>

      <Button
        onClick={handleAddToCart}
        size="lg"
        className="w-full"
        disabled={product.stock_quantity <= 0}
      >
        {product.stock_quantity > 0 ? 'Add to Bag' : 'Out of Stock'}
      </Button>

      <div className="text-sm text-muted-foreground space-y-2">
        <p>✓ Complimentary shipping on orders over ₹50,000</p>
        <p>✓ Secure checkout with Stripe</p>
        <p>✓ Lifetime quality guarantee</p>
      </div>
    </div>
  );
}