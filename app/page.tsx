import { createClient } from '@/lib/supabase/server';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function HomePage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from('products')
    .select(`
      *,
      product_images (
        url,
        is_primary,
        sort_order
      )
    `)
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('sort_order')
    .limit(8);

  const featuredProducts = products?.map((product) => {
    const images = product.product_images?.sort((a, b) => a.sort_order - b.sort_order) || [];
    const primaryImage = images.find((img) => img.is_primary)?.url || images[0]?.url;
    const hoverImage = images[1]?.url;

    return {
      ...product,
      primaryImage,
      hoverImage,
    };
  });

  return (
    <>
      <section className="relative h-[70vh] min-h-[600px] bg-secondary flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
        <div className="relative z-10 text-center px-6 space-y-8">
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-light uppercase tracking-[0.3em]">
            Timeless Elegance
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover handcrafted luxury jewelry from the heart of Kolkata
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="#featured">Explore Collection</Link>
          </Button>
        </div>
      </section>

      <section id="featured" className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em] mb-4">
            Featured Collection
          </h2>
          <p className="text-muted-foreground">
            Exquisite pieces crafted with precision and passion
          </p>
        </div>

        {featuredProducts && featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                primaryImage={product.primaryImage}
                hoverImage={product.hoverImage}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No products available at the moment.</p>
          </div>
        )}

        <div className="text-center mt-16">
          <Button asChild variant="outline" size="lg">
            <Link href="/category/necklaces">View All Products</Link>
          </Button>
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-primary text-4xl font-playfair">✦</div>
              <h3 className="font-playfair text-xl uppercase tracking-[0.2em]">
                Handcrafted Excellence
              </h3>
              <p className="text-sm text-muted-foreground">
                Each piece is meticulously crafted by master artisans
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-primary text-4xl font-playfair">✦</div>
              <h3 className="font-playfair text-xl uppercase tracking-[0.2em]">
                Premium Materials
              </h3>
              <p className="text-sm text-muted-foreground">
                Only the finest gold and gemstones in every creation
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-primary text-4xl font-playfair">✦</div>
              <h3 className="font-playfair text-xl uppercase tracking-[0.2em]">
                Lifetime Quality
              </h3>
              <p className="text-sm text-muted-foreground">
                Heirloom-quality pieces built to last generations
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}