import Link from 'next/link';
import { Instagram, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="brand-logo text-2xl text-primary">
              Meishaa
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Luxury Indian jewelry crafted with precision and passion in Kolkata.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wide mb-4">
              Shop
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/category/necklaces"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Necklaces
                </Link>
              </li>
              <li>
                <Link
                  href="/category/earrings"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Earrings
                </Link>
              </li>
              <li>
                <Link
                  href="/category/rings"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Rings
                </Link>
              </li>
              <li>
                <Link
                  href="/category/bracelets"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Bracelets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wide mb-4">
              Information
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/account"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-wide mb-4">
              Connect
            </h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@meishaa.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Meishaa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}