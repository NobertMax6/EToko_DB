import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const PromoSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium">
              Limited Time Offer
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Flash Sale
              <span className="block text-accent">Diskon Hingga 50%</span>
            </h2>
            <p className="text-primary-foreground/70 text-lg max-w-md">
              Dapatkan penawaran terbaik untuk koleksi pilihan. Jangan lewatkan kesempatan ini!
            </p>
            
            {/* Countdown */}
            <div className="flex gap-4">
              {[
                { value: '02', label: 'Hari' },
                { value: '12', label: 'Jam' },
                { value: '45', label: 'Menit' },
                { value: '30', label: 'Detik' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="bg-primary-foreground/10 rounded-lg p-3 min-w-[60px]">
                    <span className="font-display text-2xl font-bold">{item.value}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/60 mt-1 block">{item.label}</span>
                </div>
              ))}
            </div>

            <Button variant="gold" size="xl" asChild>
              <Link to="/products?sale=true">
                Belanja Sekarang
              </Link>
            </Button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
              alt="Sale promotion"
              className="rounded-2xl shadow-strong"
            />
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-2xl shadow-glow">
              <p className="font-display text-4xl font-bold">50%</p>
              <p className="text-sm">OFF</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
