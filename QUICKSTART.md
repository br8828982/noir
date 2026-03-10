# Meishaa Jewelry - Quick Start (5 minutes)

## 1. Install & Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

## 2. Set Environment Variables

Get these from Supabase and Stripe:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
```

## 3. Setup Supabase

1. Create Supabase project
2. Go to SQL Editor
3. Run: `/supabase/migrations/001_initial_schema.sql`
4. Create storage bucket: `product-images` (public)

## 4. Add Admin User

1. Sign up at http://localhost:3000/auth
2. Copy your user ID from Supabase dashboard
3. In SQL Editor, run:

```sql
INSERT INTO user_roles (user_id, role)
VALUES ('noir@test.com', 'admin');
```

## 5. Add Product

In browser console:

```javascript
const { data } = await fetch('/api/checkout', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [],
    customerDetails: { email: 'test@example.com' }
  })
}).then(r => r.json());
```

Or via Supabase dashboard directly:

1. Go to `products` table
2. Insert new row:
   - name: "Sample Necklace"
   - slug: "sample-necklace"
   - price: 25000
   - is_published: true
   - is_featured: true

## 6. Upload Image

1. Go to Storage → product-images
2. Create folder: `[product-uuid]`
3. Upload image
4. Get public URL
5. Insert into product_images table with that URL

## 7. Test

1. Go to http://localhost:3000
2. Click product
3. Add to bag
4. Checkout
5. Use card: `4242 4242 4242 4242`

## Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page |
| `app/product/[slug]/page.tsx` | Product detail |
| `app/checkout/page.tsx` | Checkout |
| `app/auth/page.tsx` | Login/signup |
| `app/account/page.tsx` | Dashboard |
| `app/admin/page.tsx` | Admin |
| `lib/cart-context.tsx` | Cart logic |
| `components/product-card.tsx` | Product card |

## Common Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run linter
```

## Useful URLs

- http://localhost:3000 - Home
- http://localhost:3000/auth - Login
- http://localhost:3000/category/necklaces - Category
- http://localhost:3000/admin - Admin panel
- http://localhost:3000/account - User dashboard

## Default Shipping Options

```
Free (5-7 days) = ₹0
Express (2-3 days) = ₹1,500
Overnight (next day) = ₹3,500
```

## Stripe Test Cards

```
Success: 4242 4242 4242 4242
Decline: 4000 0000 0000 0002
```

## Next Steps

1. Read SETUP.md for detailed configuration
2. Customize colors in app/globals.css
3. Update logo in components/navigation.tsx
4. Add more products via dashboard
5. Configure Stripe webhooks
6. Deploy to Vercel

## Need Help?

- Check SETUP.md for detailed guide
- See README.md for architecture
- Review .env.example for all variables
- Check Supabase & Stripe documentation

Ready? Start with `npm run dev` 🚀