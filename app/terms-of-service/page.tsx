export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-3xl">
      <h1 className="font-playfair text-3xl md:text-4xl uppercase tracking-[0.3em] mb-8">
        Terms of Service
      </h1>

      <div className="prose prose-invert max-w-none space-y-8">
        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">
            Agreement to Terms
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            These Terms of Service ("Terms") constitute a legally binding agreement between you
            and Meishaa Jewelry ("Company"). By accessing and using this website, you accept and
            agree to be bound by the terms and provision of this agreement.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">Use License</h2>
          <p className="text-muted-foreground leading-relaxed">
            Permission is granted to temporarily download one copy of the materials (information
            or software) on Meishaa Jewelry's website for personal, non-commercial transitory
            viewing only. This is the grant of a license, not a transfer of title, and under this
            license you may not:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose</li>
            <li>Attempt to decompile or reverse engineer any software</li>
            <li>Remove any copyright or other proprietary notations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">
            Product Information
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            All product descriptions, pricing, and availability information are subject to change
            without notice. We reserve the right to limit quantities and discontinue products at
            any time.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">
            Limitation of Liability
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In no event shall Meishaa Jewelry or its suppliers be liable for any damages
            (including, without limitation, damages for loss of data or profit, or due to
            business interruption) arising out of the use or inability to use the materials on
            Meishaa Jewelry's website.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-playfair text-2xl uppercase tracking-[0.2em]">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions about these Terms of Service, please contact us at
            contact@meishaa.in
          </p>
        </section>
      </div>
    </div>
  );
}