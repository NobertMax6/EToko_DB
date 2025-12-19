import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Terima kasih! Anda berhasil berlangganan newsletter kami.');
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Berlangganan Newsletter
          </h2>
          <p className="text-muted-foreground mb-8">
            Dapatkan update terbaru tentang koleksi baru, promo eksklusif, dan tips fashion langsung ke inbox Anda.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Masukkan email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
            <Button type="submit" variant="accent">
              Berlangganan
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            Dengan berlangganan, Anda menyetujui kebijakan privasi kami.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
