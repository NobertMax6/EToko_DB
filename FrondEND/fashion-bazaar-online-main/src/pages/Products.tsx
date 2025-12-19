import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/products/ProductCard';
import { products, categories } from '@/data/products';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, Grid3X3, LayoutGrid, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(4);
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const categoryParam = searchParams.get('category');
  const saleParam = searchParams.get('sale');
  const newParam = searchParams.get('new');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (categoryParam) {
      result = result.filter(p => p.category === categoryParam);
    }

    // Filter by sale
    if (saleParam === 'true') {
      result = result.filter(p => p.originalPrice);
    }

    // Filter by new
    if (newParam === 'true') {
      result = result.filter(p => p.isNew);
    }

    // Filter by price
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter(p => 
        p.sizes?.some(size => selectedSizes.includes(size))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [categoryParam, saleParam, newParam, sortBy, priceRange, selectedSizes]);

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '39', '40', '41', '42', '43', '44'];

  const clearFilters = () => {
    setSearchParams({});
    setPriceRange([0, 2000000]);
    setSelectedSizes([]);
    setSortBy('newest');
  };

  const activeFiltersCount = (categoryParam ? 1 : 0) + 
    (saleParam ? 1 : 0) + 
    (newParam ? 1 : 0) + 
    selectedSizes.length;

  const getCategoryName = () => {
    if (saleParam) return 'Sale';
    if (newParam) return 'Koleksi Baru';
    if (categoryParam) {
      const cat = categories.find(c => c.slug === categoryParam);
      return cat?.name || 'Semua Produk';
    }
    return 'Semua Produk';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            {getCategoryName()}
          </h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} produk ditemukan
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="flex items-center gap-4">
            {/* Mobile filter */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal size={18} />
                  Filter
                  {activeFiltersCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filter</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <FilterSection 
                    categories={categories}
                    selectedSizes={selectedSizes}
                    setSelectedSizes={setSelectedSizes}
                    allSizes={allSizes}
                    categoryParam={categoryParam}
                    setSearchParams={setSearchParams}
                  />
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop category pills */}
            <div className="hidden lg:flex items-center gap-2">
              <Button
                variant={!categoryParam ? 'default' : 'secondary'}
                size="sm"
                onClick={() => setSearchParams({})}
              >
                Semua
              </Button>
              {categories.map(cat => (
                <Button
                  key={cat.id}
                  variant={categoryParam === cat.slug ? 'default' : 'secondary'}
                  size="sm"
                  onClick={() => setSearchParams({ category: cat.slug })}
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="price-low">Harga: Rendah ke Tinggi</SelectItem>
                <SelectItem value="price-high">Harga: Tinggi ke Rendah</SelectItem>
                <SelectItem value="rating">Rating Tertinggi</SelectItem>
              </SelectContent>
            </Select>

            {/* Grid toggle */}
            <div className="hidden md:flex items-center gap-1 border border-border rounded-lg p-1">
              <button
                onClick={() => setGridCols(2)}
                className={`p-2 rounded ${gridCols === 2 ? 'bg-secondary' : ''}`}
              >
                <Grid3X3 size={18} />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-2 rounded ${gridCols === 4 ? 'bg-secondary' : ''}`}
              >
                <LayoutGrid size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Active filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {categoryParam && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm">
                {categories.find(c => c.slug === categoryParam)?.name}
                <button onClick={() => {
                  const params = new URLSearchParams(searchParams);
                  params.delete('category');
                  setSearchParams(params);
                }}>
                  <X size={14} />
                </button>
              </span>
            )}
            {selectedSizes.map(size => (
              <span key={size} className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm">
                Ukuran: {size}
                <button onClick={() => setSelectedSizes(prev => prev.filter(s => s !== size))}>
                  <X size={14} />
                </button>
              </span>
            ))}
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Hapus Semua
            </Button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
              <FilterSection 
                categories={categories}
                selectedSizes={selectedSizes}
                setSelectedSizes={setSelectedSizes}
                allSizes={allSizes}
                categoryParam={categoryParam}
                setSearchParams={setSearchParams}
              />
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                gridCols === 2 ? 'grid-cols-2' : 
                gridCols === 3 ? 'grid-cols-2 md:grid-cols-3' : 
                'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              }`}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg mb-4">
                  Tidak ada produk yang sesuai dengan filter Anda.
                </p>
                <Button onClick={clearFilters}>
                  Hapus Filter
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

interface FilterSectionProps {
  categories: typeof categories;
  selectedSizes: string[];
  setSelectedSizes: React.Dispatch<React.SetStateAction<string[]>>;
  allSizes: string[];
  categoryParam: string | null;
  setSearchParams: ReturnType<typeof useSearchParams>[1];
}

const FilterSection = ({ 
  categories, 
  selectedSizes, 
  setSelectedSizes, 
  allSizes,
  categoryParam,
  setSearchParams 
}: FilterSectionProps) => (
  <>
    {/* Categories */}
    <div>
      <h3 className="font-medium mb-4">Kategori</h3>
      <div className="space-y-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSearchParams({ category: cat.slug })}
            className={`block w-full text-left py-2 px-3 rounded-lg transition-colors ${
              categoryParam === cat.slug 
                ? 'bg-primary text-primary-foreground' 
                : 'hover:bg-secondary'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>

    {/* Sizes */}
    <div>
      <h3 className="font-medium mb-4">Ukuran</h3>
      <div className="flex flex-wrap gap-2">
        {allSizes.map(size => (
          <button
            key={size}
            onClick={() => {
              setSelectedSizes(prev =>
                prev.includes(size)
                  ? prev.filter(s => s !== size)
                  : [...prev, size]
              );
            }}
            className={`px-3 py-1.5 border rounded-lg text-sm transition-colors ${
              selectedSizes.includes(size)
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border hover:border-primary'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  </>
);

export default ProductsPage;
