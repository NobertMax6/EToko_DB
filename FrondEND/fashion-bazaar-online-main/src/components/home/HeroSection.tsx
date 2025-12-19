import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
              Koleksi Terbaru 2024
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Temukan
              <span className="block text-accent">Gaya Elegan</span>
              Anda
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              Eksplorasi koleksi fashion premium kami dengan kualitas terbaik untuk penampilan terbaik Anda.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" asChild>
              <Link to="/products">
                Belanja Sekarang
                <ArrowRight size={20} />
              </Link>
            </Button>
            <Button variant="hero-outline" asChild>
              <Link to="/products?new=true">
                Lihat Koleksi Baru
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-12 pt-8 border-t border-border">
            <div>
              <p className="font-display text-3xl font-bold">500+</p>
              <p className="text-sm text-muted-foreground">Produk Premium</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold">50K+</p>
              <p className="text-sm text-muted-foreground">Pelanggan Puas</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold">4.9</p>
              <p className="text-sm text-muted-foreground">Rating Toko</p>
            </div>
          </div>
        </div>

        {/* Hero Images */}
        <div className="relative hidden lg:block">
          <div className="relative z-10 animate-slide-up">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600"
              alt="Fashion model"
              className="w-full max-w-md mx-auto rounded-2xl shadow-strong"
            />
          </div>
          
          {/* Floating cards */}
          <div className="absolute top-10 -left-8 bg-background p-4 rounded-xl shadow-medium animate-float stagger-1">
            <p className="text-sm font-medium">Flash Sale!</p>
            <p className="text-accent font-bold">Diskon 50%</p>
          </div>
          
          <div className="absolute bottom-20 -right-8 bg-background p-4 rounded-xl shadow-medium animate-float stagger-2">
            <p className="text-sm font-medium">Free Shipping</p>
            <p className="text-muted-foreground text-sm">Min. Rp500.000</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
