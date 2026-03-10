import { createClient } from '@/lib/supabase/server';
import { ProductCard } from '@/components/product-card';
import Link from 'next/link';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single();

  const query = supabase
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
    .order('sort_order');

  if (category) {
    query.eq('category_id', category.id);
  }

  const { data: products } = await query;

  const productList = products?.map((product) => {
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
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-foreground">{category?.name || 'All Products'}</span>
        </nav>

        <div className="text-center space-y-4 mb-12">
          <h1 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em]">
            {category?.name || 'All Products'}
          </h1>
          {category?.description && (
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {productList && productList.length > 0 ? (
        <>
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
            <p className="text-sm text-muted-foreground">
              {productList.length} {productList.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
            {productList.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                primaryImage={product.primaryImage}
                hoverImage={product.hoverImage}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}