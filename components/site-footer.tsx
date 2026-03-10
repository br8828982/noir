import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="bg-secondary border-t border-border mt-24">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-playfair uppercase tracking-[0.3em] font-light mb-6">
              M E I S H A A
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Indian luxury jewelry crafted with heritage and excellence in
              Kolkata.
            </p>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] mb-6">Shop</h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/category/necklaces"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Necklaces
              </Link>
              <Link
                href="/category/earrings"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Earrings
              </Link>
              <Link
                href="/category/rings"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Rings
              </Link>
              <Link
                href="/category/bracelets"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Bracelets
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] mb-6">
              Information
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/account"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                My Account
              </Link>
              <Link
                href="/privacy-policy"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] mb-6">Contact</h4>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>Kolkata, India</p>
              <p>contact@meishaa.in</p>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Meishaa Jewelry. All rights reserved.
        </div>
      </div>
    </footer>
  );
}