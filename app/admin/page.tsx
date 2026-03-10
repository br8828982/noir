'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';
import Link from 'next/link';
import { Edit, Trash2, Plus } from 'lucide-react';

export default function AdminPage() {
  const supabase = createClient();
  const { toast } = useToast();

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: productsData }, { data: categoriesData }, { data: ordersData }] =
          await Promise.all([
            supabase.from('products').select('*').order('created_at', { ascending: false }),
            supabase.from('categories').select('*').order('sort_order'),
            supabase.from('orders').select('*').order('created_at', { ascending: false }),
          ]);

        setProducts(productsData || []);
        setCategories(categoriesData || []);
        setOrders(ordersData || []);
      } catch (error: any) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [supabase, toast]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em] mb-12">
        Admin Panel
      </h1>

      <Tabs defaultValue="products" className="max-w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">
            Products ({products.length})
          </TabsTrigger>
          <TabsTrigger value="categories">
            Categories ({categories.length})
          </TabsTrigger>
          <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Products</CardTitle>
              <Button asChild size="sm">
                <Link href="/admin/products/new">
                  <Plus className="h-4 w-4 mr-2" />
                  New Product
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4">Name</th>
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-right py-3 px-4">Price</th>
                      <th className="text-center py-3 px-4">Stock</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-center py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-secondary">
                        <td className="py-3 px-4">{product.name}</td>
                        <td className="py-3 px-4">{product.category_id || '—'}</td>
                        <td className="text-right py-3 px-4">
                          {formatCurrency(product.price)}
                        </td>
                        <td className="text-center py-3 px-4">{product.stock_quantity}</td>
                        <td className="py-3 px-4">
                          {product.is_published ? (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1">
                              Published
                            </span>
                          ) : (
                            <span className="text-xs bg-muted text-muted-foreground px-2 py-1">
                              Draft
                            </span>
                          )}
                        </td>
                        <td className="text-center py-3 px-4">
                          <div className="flex gap-2 justify-center">
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/admin/products/${product.id}`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="ghost" size="sm" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Categories</CardTitle>
              <Button asChild size="sm">
                <Link href="/admin/categories/new">
                  <Plus className="h-4 w-4 mr-2" />
                  New Category
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categories.map((category) => (
                  <div key={category.id} className="border border-border p-4 flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{category.name}</h4>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/admin/categories/${category.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4">Order ID</th>
                      <th className="text-left py-3 px-4">Customer</th>
                      <th className="text-right py-3 px-4">Total</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 10).map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-secondary">
                        <td className="py-3 px-4 font-mono text-xs">{order.id.substring(0, 8)}</td>
                        <td className="py-3 px-4">{order.customer_email}</td>
                        <td className="text-right py-3 px-4">{formatCurrency(order.total)}</td>
                        <td className="py-3 px-4">
                          <span className="text-xs uppercase tracking-[0.2em] bg-secondary px-2 py-1">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">
                          {formatDate(order.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}