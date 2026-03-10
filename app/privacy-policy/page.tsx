export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl">
      <h1 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em] mb-8">
        Privacy Policy
      </h1>

      <div className="prose prose-invert max-w-none space-y-8">
        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">Introduction</h2>
          <p className="text-muted-foreground leading-relaxed">
            Meishaa Jewelry ("we," "us," "our," or "Company") is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, disclose, and otherwise
            handle your information.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">
            Information We Collect
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information you provide directly to us, such as when you:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Create an account</li>
            <li>Place an order</li>
            <li>Subscribe to our newsletter</li>
            <li>Contact us for support</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">
            How We Use Your Information
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We use the information we collect to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Send transactional communications</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We implement appropriate security measures to protect your personal information.
            However, no method of transmission over the Internet or electronic storage is
            completely secure.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about this Privacy Policy, please contact us at
            contact@meishaa.in
          </p>
        </section>
      </div>
    </div>
  );
}