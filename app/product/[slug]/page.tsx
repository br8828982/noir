import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { ProductGallery } from '@/components/product-gallery';
import { ProductDetails } from '@/components/product-details';
import Link from 'next/link';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      product_images (
        id,
        url,
        alt_text,
        is_primary,
        sort_order
      ),
      categories (
        name,
        slug
      )
    `)
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!product) {
    notFound();
  }

  const images = product.product_images?.sort((a, b) => a.sort_order - b.sort_order) || [];
  const primaryImage = images.find((img) => img.is_primary)?.url || images[0]?.url;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          {product.categories && (
            <>
              <Link
                href={`/category/${product.categories.slug}`}
                className="hover:text-foreground transition-colors"
              >
                {product.categories.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <ProductGallery images={images} productName={product.name} />
        <ProductDetails product={product} />
      </div>
    </div>
  );
}