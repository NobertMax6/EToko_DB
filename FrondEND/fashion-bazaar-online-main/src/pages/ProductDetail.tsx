import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { products, formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { 
  ShoppingBag, 
  Heart, 
  Star, 
  Truck, 
  RotateCcw, 
  Shield, 
  Minus, 
  Plus,
  ChevronRight
} from 'lucide-react';
import ProductCard from '@/components/products/ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Produk tidak ditemukan</h1>
          <Button asChild>
            <Link to="/products">Kembali ke Produk</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground">Beranda</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-foreground">Produk</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`} className="hover:text-foreground capitalize">
            {product.category}
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-secondary rounded-2xl overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-24 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="flex gap-2">
              {product.isNew && (
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  NEW
                </span>
              )}
              {discount > 0 && (
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                  -{discount}% OFF
                </span>
              )}
            </div>

            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-muted'}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  {product.rating} ({product.reviewCount} ulasan)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-muted-foreground">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors && (
              <div>
                <p className="font-medium mb-3">Warna: {selectedColor}</p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.name
                          ? 'border-primary ring-2 ring-primary ring-offset-2'
                          : 'border-border hover:border-primary'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && (
              <div>
                <div className="flex justify-between mb-3">
                  <p className="font-medium">Ukuran</p>
                  <button className="text-sm text-accent hover:underline">
                    Panduan Ukuran
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-4 border-2 rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="font-medium mb-3">Jumlah</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <span className="text-muted-foreground text-sm">
                  {product.stock} tersedia
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                variant="hero"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.sizes && !selectedSize}
              >
                <ShoppingBag size={20} />
                Tambah ke Keranjang
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-14 w-14"
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="mx-auto mb-2 text-accent" size={24} />
                <p className="text-sm font-medium">Gratis Ongkir</p>
                <p className="text-xs text-muted-foreground">Min. Rp500.000</p>
              </div>
              <div className="text-center">
                <RotateCcw className="mx-auto mb-2 text-accent" size={24} />
                <p className="text-sm font-medium">30 Hari Retur</p>
                <p className="text-xs text-muted-foreground">Garansi uang kembali</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto mb-2 text-accent" size={24} />
                <p className="text-sm font-medium">100% Original</p>
                <p className="text-xs text-muted-foreground">Produk asli</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0">
              <TabsTrigger 
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
              >
                Deskripsi
              </TabsTrigger>
              <TabsTrigger 
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
              >
                Ulasan ({product.reviewCount})
              </TabsTrigger>
              <TabsTrigger 
                value="shipping"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
              >
                Pengiriman
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="py-8">
              <div className="prose max-w-none">
                <p className="text-muted-foreground">{product.description}</p>
                <h3 className="font-display text-lg font-semibold mt-6 mb-3">Detail Produk</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Material premium berkualitas tinggi</li>
                  <li>Proses produksi yang teliti dan berkualitas</li>
                  <li>Nyaman digunakan sehari-hari</li>
                  <li>Mudah dirawat dan dicuci</li>
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="py-8">
              <div className="space-y-6">
                {/* Review summary */}
                <div className="flex items-center gap-8 p-6 bg-secondary rounded-xl">
                  <div className="text-center">
                    <p className="font-display text-5xl font-bold">{product.rating}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="text-accent fill-accent" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{product.reviewCount} ulasan</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2 mb-1">
                        <span className="text-sm w-3">{star}</span>
                        <Star size={14} className="text-accent fill-accent" />
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent rounded-full"
                            style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 7 : star === 2 ? 2 : 1}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample reviews */}
                <div className="space-y-4">
                  {[
                    { name: 'Andi S.', rating: 5, date: '2 hari lalu', comment: 'Kualitas sangat bagus, sesuai dengan deskripsi. Pengiriman cepat!' },
                    { name: 'Sari W.', rating: 4, date: '1 minggu lalu', comment: 'Bahan nyaman, tapi ukurannya sedikit lebih besar dari biasanya.' },
                  ].map((review, index) => (
                    <div key={index} className="p-4 border border-border rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center font-medium">
                            {review.name[0]}
                          </div>
                          <div>
                            <p className="font-medium">{review.name}</p>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} size={12} className={i < review.rating ? 'text-accent fill-accent' : 'text-muted'} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="shipping" className="py-8">
              <div className="space-y-4 text-muted-foreground">
                <p>Kami menyediakan berbagai opsi pengiriman:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Regular</strong> - 3-5 hari kerja (Rp15.000 - Rp30.000)</li>
                  <li><strong>Express</strong> - 1-2 hari kerja (Rp25.000 - Rp50.000)</li>
                  <li><strong>Same Day</strong> - Hari yang sama untuk area Jabodetabek (Rp50.000)</li>
                </ul>
                <p className="font-medium text-foreground">Gratis ongkir untuk pembelian di atas Rp500.000!</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-bold mb-8">Produk Serupa</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
