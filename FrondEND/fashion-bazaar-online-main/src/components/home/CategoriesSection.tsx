import { Link } from 'react-router-dom';
import { categories } from '@/data/products';
import { ArrowRight } from 'lucide-react';

const CategoriesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Belanja Berdasarkan Kategori
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Temukan koleksi lengkap kami mulai dari pakaian, aksesoris, hingga sepatu premium
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className={`group relative overflow-hidden rounded-2xl aspect-[3/4] animate-slide-up stagger-${index + 1}`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl font-semibold text-primary-foreground mb-2">
                  {category.name}
                </h3>
                <div className="flex items-center gap-2 text-primary-foreground/80 group-hover:text-accent transition-colors">
                  <span className="text-sm">Lihat Koleksi</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
