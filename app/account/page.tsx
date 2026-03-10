'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';
import Link from 'next/link';
import { Copy, Check } from 'lucide-react';

export default function AccountPage() {
  const supabase = createClient();
  const { toast } = useToast();

  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedTrackingId, setCopiedTrackingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) throw new Error('Not authenticated');

        setUser(user);

        const [{ data: profileData }, { data: ordersData }, { data: addressesData }] =
          await Promise.all([
            supabase.from('profiles').select('*').eq('user_id', user.id).single(),
            supabase
              .from('orders')
              .select(
                `
              *,
              order_items (*)
            `
              )
              .eq('user_id', user.id)
              .order('created_at', { ascending: false }),
            supabase.from('addresses').select('*').eq('user_id', user.id),
          ]);

        setProfile(profileData);
        setOrders(ordersData || []);
        setAddresses(addressesData || []);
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

  const copyToClipboard = (text: string, trackingId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTrackingId(trackingId);
    setTimeout(() => setCopiedTrackingId(null), 2000);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <p className="text-muted-foreground mb-6">Please sign in to view your account</p>
        <Button asChild>
          <Link href="/auth">Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em] mb-12">
        My Account
      </h1>

      <Tabs defaultValue="profile" className="max-w-4xl">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Email</Label>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <div className="space-y-2">
                <Label>Display Name</Label>
                <p className="text-sm">{profile?.display_name || 'Not set'}</p>
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <p className="text-sm">{profile?.phone || 'Not set'}</p>
              </div>
              <Button>Edit Profile</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Order History</CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <p className="text-sm text-muted-foreground">No orders yet</p>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-border p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm text-muted-foreground">Order ID</p>
                          <p className="font-mono text-sm">{order.id.substring(0, 8)}...</p>
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] bg-secondary px-3 py-1">
                          {order.status}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Date</p>
                          <p className="text-sm">{formatDate(order.created_at)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total</p>
                          <p className="text-sm font-medium">{formatCurrency(order.total)}</p>
                        </div>
                      </div>

                      {order.tracking_number && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Tracking</p>
                          <div className="flex items-center gap-2">
                            <p className="font-mono text-sm">{order.tracking_number}</p>
                            <button
                              onClick={() =>
                                copyToClipboard(order.tracking_number, order.id)
                              }
                              className="opacity-70 hover:opacity-100 transition-opacity"
                            >
                              {copiedTrackingId === order.id ? (
                                <Check className="h-4 w-4 text-primary" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Addresses Tab */}
        <TabsContent value="addresses">
          <Card>
            <CardHeader>
              <CardTitle>Saved Addresses</CardTitle>
            </CardHeader>
            <CardContent>
              {addresses.length === 0 ? (
                <p className="text-sm text-muted-foreground">No saved addresses</p>
              ) : (
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <div key={address.id} className="border border-border p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <p className="font-medium">{address.label}</p>
                        {address.is_default && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm">{address.full_name}</p>
                      <p className="text-sm text-muted-foreground">{address.address_line1}</p>
                      {address.address_line2 && (
                        <p className="text-sm text-muted-foreground">{address.address_line2}</p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.state} {address.postal_code}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Change Password</h4>
                <p className="text-sm text-muted-foreground">
                  Update your password to keep your account secure
                </p>
                <Button>Change Password</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}