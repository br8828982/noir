# Meishaa Jewelry - Luxury E-Commerce Platform

A premium e-commerce platform for Indian luxury jewelry built with Next.js 15, Supabase, and Stripe.

## Tech Stack

- **Frontend:** Next.js 15 (App Router, Server Components)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Payments:** Stripe Checkout
- **Deployment:** Vercel

## Features

- 🛍️ Product showcase with image gallery and zoom
- 🛒 Client-side shopping cart with localStorage persistence
- 🔐 User authentication (email/password, email verification)
- 💳 Stripe payment integration (INR currency)
- 📦 Order management and tracking
- 👤 User account dashboard with order history
- 📍 Address management
- 🏪 Admin panel for products, categories, and orders
- 📱 Fully responsive design
- ✨ Dark luxe aesthetic (charcoal + gold)

## Setup

### 1. Clone & Install

```bash
npm install
```

### 2. Supabase Setup

1. Create a Supabase project
2. Run the migration in `/supabase/migrations/001_initial_schema.sql`
3. Enable Row-Level Security (RLS) on all tables
4. Create a storage bucket named `product-images` (public)

### 3. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Create Admin User

In Supabase dashboard, create a user then insert into `user_roles`:

```sql
INSERT INTO user_roles (user_id, role)
VALUES ('<user-id>', 'admin');
```

### 5. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Routes

- `/` - Home
- `/category/[slug]` - Products by category
- `/product/[slug]` - Product detail
- `/auth` - Login/signup
- `/checkout` - Checkout
- `/order-success` - Order confirmation
- `/account` - User dashboard
- `/admin` - Admin panel
- `/privacy-policy` - Privacy policy
- `/terms-of-service` - Terms

## Database Schema

### Core Tables

- `profiles` - User profiles
- `user_roles` - Admin/moderator roles
- `categories` - Product categories
- `products` - Products
- `product_images` - Product images
- `orders` - Customer orders
- `order_items` - Order line items
- `addresses` - Saved shipping addresses

## Deployment

Deploy to Vercel:

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables
4. Deploy

## Color System (HSL)

```css
--background: 30 10% 6%;
--foreground: 40 20% 90%;
--primary: 43 74% 49%; /* Gold */
--secondary: 30 5% 12%;
--accent: 43 74% 49%;
```

## Typography

- **Headings:** Playfair Display (300-700 weight)
- **Body:** DM Sans

## Development

### Add Product

```typescript
supabase.from('products').insert({
  name: 'Necklace Name',
  slug: 'necklace-name',
  price: 15000,
  category_id: '...',
  is_published: true,
  is_featured: true,
  stock_quantity: 10,
  description: '...',
  material: 'Gold',
  weight: '5.2g'
});
```

### Add Category

```typescript
supabase.from('categories').insert({
  name: 'Necklaces',
  slug: 'necklaces',
  description: 'Exquisite necklaces collection'
});
```

## Notes

- Zero border-radius (square edges) throughout
- Generous spacing and padding
- INR currency formatting
- Email verification required for signup
- Stripe Checkout (redirect mode)
- Service Role needed for order creation

## License

All rights reserved © 2026 Meishaa Jewelry