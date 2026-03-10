# Meishaa Jewelry - Complete Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Stripe account
- Vercel account (for deployment)

## Step-by-Step Setup

### 1. Local Development Setup

```bash
# Clone repository
git clone <your-repo>
cd meishaa-jewelry

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

### 2. Supabase Configuration

#### Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy your project URL and anon key

#### Create Storage Bucket

1. In Supabase dashboard, go to Storage
2. Create new bucket: `product-images`
3. Make it public
4. Add policy for public read access

#### Run Database Migrations

1. Go to SQL Editor in Supabase
2. Create new query
3. Copy and paste contents of `/supabase/migrations/001_initial_schema.sql`
4. Execute

#### Enable RLS on All Tables

In SQL Editor, run:

```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
```

### 3. Stripe Configuration

#### Get API Keys

1. Go to [stripe.com](https://stripe.com)
2. Create account or login
3. Go to Developers → API keys
4. Copy Publishable Key (pk_test_...)
5. Copy Secret Key (sk_test_...)

#### Configure Webhook (Optional for Production)

For production, set up Stripe webhook to `/api/webhooks/stripe` to handle payment confirmations.

### 4. Environment Variables

Update `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxx...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 5. Create Admin User

#### Option 1: Via Supabase Dashboard

1. Go to Authentication → Users
2. Invite new user
3. Confirm email
4. In SQL Editor, insert admin role:

```sql
INSERT INTO user_roles (user_id, role)
VALUES ('<user-uuid>', 'admin');
```

#### Option 2: Via Email Auth

1. Sign up at http://localhost:3000/auth
2. Verify email
3. Get user ID from `auth.users` table
4. Insert admin role (see above)

### 6. Add Sample Products

#### Create Category

```typescript
// In browser console or via Supabase
const { data, error } = await supabase
  .from('categories')
  .insert({
    name: 'Necklaces',
    slug: 'necklaces',
    description: 'Premium necklace collection',
    sort_order: 1
  });
```

#### Create Product

```typescript
const { data: product } = await supabase
  .from('products')
  .insert({
    name: 'Gold Pendant Necklace',
    slug: 'gold-pendant-necklace',
    description: 'Exquisite 22K gold pendant',
    price: 25000,
    compare_at_price: 30000,
    category_id: 'category-uuid',
    material: '22K Gold',
    weight: '8.5g',
    dimensions: '2cm x 2cm',
    stock_quantity: 5,
    is_published: true,
    is_featured: true,
    is_new: true,
    sort_order: 1
  });
```

#### Upload Product Image

```typescript
const file = new File([blob], 'necklace.jpg', { type: 'image/jpeg' });

const { data: uploaded } = await supabase.storage
  .from('product-images')
  .upload(`${product.id}/primary.jpg`, file, {
    cacheControl: '3600',
    upsert: false
  });

// Get public URL
const { data: { publicUrl } } = supabase.storage
  .from('product-images')
  .getPublicUrl(uploaded.path);

// Create product image record
await supabase
  .from('product_images')
  .insert({
    product_id: product.id,
    url: publicUrl,
    alt_text: 'Gold pendant necklace',
    is_primary: true,
    sort_order: 0
  });
```

### 7. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

### 8. Test Checkout

1. Add product to cart
2. Go to checkout
3. Fill form
4. Use Stripe test card: `4242 4242 4242 4242`
5. Any future expiry, any CVC

## File Structure

```
meishaa-jewelry/
├── app/
│   ├── admin/               # Admin pages
│   ├── account/             # User account dashboard
│   ├── auth/                # Auth pages
│   ├── category/[slug]/     # Category pages
│   ├── checkout/            # Checkout page
│   ├── product/[slug]/      # Product detail
│   ├── api/                 # API routes
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # shadcn components
│   ├── navigation.tsx       # Header
│   ├── cart-sheet.tsx       # Shopping bag
│   └── product-card.tsx     # Product card
├── lib/
│   ├── cart-context.tsx     # Cart state
│   ├── utils.ts             # Utilities
│   └── supabase/            # Supabase clients
├── supabase/
│   └── migrations/          # SQL migrations
├── app/
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
└── package.json
```

## Production Deployment

### Vercel Deployment

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Set Production URLs

1. Update `NEXT_PUBLIC_SITE_URL` to your Vercel domain
2. Update Supabase auth redirect URLs
3. Update Stripe webhook endpoint (if using webhooks)

## Troubleshooting

### "Not authenticated" error

- Check if user is logged in
- Verify Supabase credentials in `.env.local`
- Clear browser cookies

### Cart not persisting

- Check if localStorage is enabled
- Verify browser console for errors

### Stripe redirect not working

- Verify `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is correct
- Check CORS settings in Stripe dashboard
- Ensure `NEXT_PUBLIC_SITE_URL` matches your domain

### RLS policy errors

- Check if RLS is enabled on table
- Verify user has correct role in `user_roles` table
- Check policy conditions in Supabase UI

## Support

For questions, contact: contact@meishaa.in