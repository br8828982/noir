# Meishaa Jewelry - Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Supabase project created with all tables
- [ ] Stripe account setup with API keys
- [ ] Product images uploaded to Supabase Storage
- [ ] At least one product created and published
- [ ] Admin user created
- [ ] Local testing complete

## Vercel Deployment

### 1. Prepare Repository

```bash
# Make sure all changes are committed
git add .
git commit -m "Initial commit: Meishaa Jewelry e-commerce"
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import GitHub repository
4. Select your repo

### 3. Set Environment Variables

In Vercel project settings, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxx...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx (use live key)
STRIPE_SECRET_KEY=sk_live_xxxxx (use live key)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 4. Configure Build Settings

- **Framework:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Environment:** Production

### 5. Deploy

Click "Deploy" and wait for build to complete.

## Post-Deployment Configuration

### 1. Update Supabase Auth URLs

In Supabase dashboard → Authentication → URL Configuration:

```
Redirect URLs:
https://your-domain.com/auth/callback
https://your-domain.com/
```

### 2. Update Stripe

1. Go to Stripe Dashboard
2. Update webhook URL:
   - Endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`

3. Switch to live API keys in production

### 3. Database Backups

Enable automatic backups in Supabase:

1. Go to Project Settings
2. Backups
3. Enable daily backups

## SSL/TLS Certificate

Vercel automatically provides SSL certificates. No additional configuration needed.

## DNS Configuration

If using custom domain:

1. In Vercel, go to Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. Wait for verification (usually 10 mins)

## Monitoring & Logs

### Vercel Logs

```bash
# View deployment logs
vercel logs --prod
```

### Supabase Logs

Check Supabase dashboard for:
- Database query logs
- Auth logs
- API usage

## Performance Optimization

### 1. Image Optimization

Already enabled via Next.js Image component.

### 2. Caching

- Static pages cached by Vercel CDN
- Product images cached via Supabase CDN

### 3. Database Query Optimization

Ensure indexes are created:

```sql
-- Already created in migration
CREATE INDEX idx_products_published ON products(is_published);
CREATE INDEX idx_products_featured ON products(is_featured);
CREATE INDEX idx_orders_user ON orders(user_id);
```

## Scaling Considerations

### As Traffic Grows

1. **Database:** Upgrade Supabase plan for higher connection limits
2. **Storage:** Monitor Supabase Storage usage
3. **API Limits:** Stripe has built-in rate limiting
4. **CDN:** Vercel automatically scales

### Cost Optimization

- Monitor Supabase database connections
- Review Stripe transaction fees
- Use Vercel analytics to identify slow routes

## Security Checklist

- [ ] HTTPS enabled (automatic with Vercel)
- [ ] Environment variables not committed
- [ ] RLS policies enabled on all tables
- [ ] Stripe webhooks secured
- [ ] Regular security updates
- [ ] Database backups enabled

## Maintenance

### Weekly

- Monitor error logs
- Check Stripe payment notifications
- Review database performance

### Monthly

- Update dependencies: `npm update`
- Review Stripe charges
- Check storage usage

### Quarterly

- Security audit
- Performance benchmarking
- Feature review

## Troubleshooting

### Build Fails

1. Check Vercel build logs
2. Verify all dependencies in package.json
3. Ensure environment variables are set
4. Clear build cache: Settings → Git → Clear Build Cache

### 502 Bad Gateway

1. Check Supabase status
2. Check Stripe status
3. Review error logs
4. Restart deployment

### Slow Performance

1. Check Vercel analytics
2. Review database query performance
3. Monitor Stripe API response times
4. Optimize images

### Payment Processing Issues

1. Verify Stripe API keys in production
2. Check webhook configuration
3. Review Stripe dashboard for errors
4. Check payment intent status

## Rollback

If you need to rollback to a previous version:

1. In Vercel, go to Deployments
2. Find previous successful deployment
3. Click "Redeploy"

## Support Contacts

- **Vercel:** support@vercel.com
- **Supabase:** support@supabase.io
- **Stripe:** support@stripe.com
- **Your Domain:** contact@meishaa.in

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)