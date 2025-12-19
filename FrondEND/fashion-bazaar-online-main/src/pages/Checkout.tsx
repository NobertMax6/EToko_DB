import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { formatPrice } from '@/data/products';
import { 
  CreditCard, 
  Wallet, 
  Building2, 
  Truck,
  MapPin,
  ChevronRight,
  Check,
  Package,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Shipping form
  const [shippingForm, setShippingForm] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
  });

  // Shipping method
  const [shippingMethod, setShippingMethod] = useState('regular');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState('transfer');

  const shippingOptions = {
    regular: { name: 'Reguler (3-5 hari)', price: 25000 },
    express: { name: 'Express (1-2 hari)', price: 45000 },
    sameday: { name: 'Same Day (Jabodetabek)', price: 60000 },
  };

  const shipping = subtotal >= 500000 ? 0 : shippingOptions[shippingMethod as keyof typeof shippingOptions].price;
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + shipping + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!shippingForm.fullName || !shippingForm.phone || !shippingForm.address || 
        !shippingForm.city || !shippingForm.province || !shippingForm.postalCode) {
      toast.error('Mohon lengkapi semua data pengiriman!');
      return;
    }

    setStep(2);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newOrderId = `LUXE-${Date.now().toString().slice(-8)}`;
    setOrderId(newOrderId);
    setIsProcessing(false);
    setStep(3);
    clearCart();
  };

  if (items.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Steps indicator */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-center gap-4">
            {[
              { num: 1, label: 'Pengiriman' },
              { num: 2, label: 'Pembayaran' },
              { num: 3, label: 'Selesai' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className={`flex items-center gap-2 ${step >= s.num ? 'text-foreground' : 'text-muted-foreground'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                    step > s.num ? 'bg-accent text-accent-foreground' :
                    step === s.num ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  }`}>
                    {step > s.num ? <Check size={16} /> : s.num}
                  </div>
                  <span className="hidden sm:inline font-medium">{s.label}</span>
                </div>
                {i < 2 && (
                  <ChevronRight size={20} className="mx-2 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Shipping */}
        {step === 1 && (
          <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="text-accent" size={20} />
                  Alamat Pengiriman
                </h2>

                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Nama Lengkap</Label>
                      <Input
                        id="fullName"
                        value={shippingForm.fullName}
                        onChange={(e) => setShippingForm({...shippingForm, fullName: e.target.value})}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">No. Telepon</Label>
                      <Input
                        id="phone"
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({...shippingForm, phone: e.target.value})}
                        placeholder="08123456789"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Alamat Lengkap</Label>
                    <Input
                      id="address"
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({...shippingForm, address: e.target.value})}
                      placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan"
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Kota</Label>
                      <Input
                        id="city"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({...shippingForm, city: e.target.value})}
                        placeholder="Jakarta"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="province">Provinsi</Label>
                      <Input
                        id="province"
                        value={shippingForm.province}
                        onChange={(e) => setShippingForm({...shippingForm, province: e.target.value})}
                        placeholder="DKI Jakarta"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Kode Pos</Label>
                      <Input
                        id="postalCode"
                        value={shippingForm.postalCode}
                        onChange={(e) => setShippingForm({...shippingForm, postalCode: e.target.value})}
                        placeholder="12345"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <h3 className="font-medium mb-4 flex items-center gap-2">
                      <Truck className="text-accent" size={18} />
                      Metode Pengiriman
                    </h3>
                    <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                      {Object.entries(shippingOptions).map(([key, option]) => (
                        <div key={key} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary transition-colors">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value={key} id={key} />
                            <Label htmlFor={key} className="cursor-pointer">
                              {option.name}
                            </Label>
                          </div>
                          <span className="font-medium">
                            {subtotal >= 500000 && key === 'regular' ? (
                              <span className="text-accent">Gratis</span>
                            ) : (
                              formatPrice(option.price)
                            )}
                          </span>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <Button type="submit" className="w-full mt-6" variant="hero">
                    Lanjut ke Pembayaran
                    <ChevronRight size={18} />
                  </Button>
                </form>
              </div>
            </div>

            {/* Order summary sidebar */}
            <div className="lg:col-span-2">
              <OrderSummary items={items} subtotal={subtotal} shipping={shipping} tax={tax} total={total} />
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-card rounded-xl border border-border p-6">
                <button 
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
                >
                  <ArrowLeft size={18} />
                  Kembali
                </button>

                <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard className="text-accent" size={20} />
                  Metode Pembayaran
                </h2>

                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'transfer' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'
                  }`}>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="transfer" id="transfer" />
                      <Label htmlFor="transfer" className="cursor-pointer flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Building2 size={20} className="text-accent" />
                            <span>Transfer Bank</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">BCA, Mandiri, BNI, BRI</p>
                      </Label>
                    </div>
                  </div>

                  <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'ewallet' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'
                  }`}>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="ewallet" id="ewallet" />
                      <Label htmlFor="ewallet" className="cursor-pointer flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Wallet size={20} className="text-accent" />
                            <span>E-Wallet</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">GoPay, OVO, DANA, ShopeePay</p>
                      </Label>
                    </div>
                  </div>

                  <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'
                  }`}>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="cursor-pointer flex-1">
                        <div className="flex items-center gap-3">
                          <Package size={20} className="text-accent" />
                          <span>Bayar di Tempat (COD)</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">Bayar saat barang diterima</p>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                <Button 
                  onClick={handlePayment} 
                  className="w-full mt-6" 
                  variant="hero"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Memproses Pembayaran...' : `Bayar ${formatPrice(total)}`}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <OrderSummary items={items} subtotal={subtotal} shipping={shipping} tax={tax} total={total} />
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-card rounded-xl border border-border p-8">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-accent" />
              </div>
              
              <h1 className="font-display text-3xl font-bold mb-2">Pesanan Berhasil!</h1>
              <p className="text-muted-foreground mb-6">
                Terima kasih atas pesanan Anda. Kami akan segera memproses pesanan Anda.
              </p>

              <div className="bg-secondary rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground">No. Pesanan</p>
                <p className="font-display text-2xl font-bold">{orderId}</p>
              </div>

              {/* Receipt preview */}
              <div className="border border-border rounded-lg p-6 text-left mb-6">
                <div className="text-center border-b border-dashed border-border pb-4 mb-4">
                  <h2 className="font-display text-xl font-bold">LUXE.</h2>
                  <p className="text-xs text-muted-foreground">Jl. Sudirman No. 123, Jakarta</p>
                  <p className="text-xs text-muted-foreground">Tel: +62 21 1234 5678</p>
                </div>

                <div className="space-y-2 text-sm border-b border-dashed border-border pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">No. Transaksi</span>
                    <span>{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tanggal</span>
                    <span>{new Date().toLocaleDateString('id-ID', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Metode Bayar</span>
                    <span className="capitalize">{paymentMethod === 'transfer' ? 'Transfer Bank' : paymentMethod === 'ewallet' ? 'E-Wallet' : 'COD'}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm border-b border-dashed border-border pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ongkir</span>
                    <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">PPN (11%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="text-center mt-6 pt-4 border-t border-dashed border-border">
                  <p className="text-xs text-muted-foreground">Simpan struk ini sebagai bukti transaksi</p>
                  <p className="text-xs text-muted-foreground">Terima kasih telah berbelanja di LUXE.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" onClick={() => window.print()}>
                  Cetak Resi
                </Button>
                <Button asChild>
                  <Link to="/products">Lanjut Belanja</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

interface OrderSummaryProps {
  items: ReturnType<typeof useCart>['items'];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

const OrderSummary = ({ items, subtotal, shipping, tax, total }: OrderSummaryProps) => (
  <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
    <h3 className="font-display text-lg font-bold mb-4">Ringkasan Pesanan</h3>
    
    <div className="space-y-4 max-h-60 overflow-auto mb-4">
      {items.map((item) => (
        <div key={item.product.id} className="flex gap-3">
          <img 
            src={item.product.images[0]} 
            alt={item.product.name}
            className="w-16 h-20 object-cover rounded-lg"
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{item.product.name}</p>
            <p className="text-xs text-muted-foreground">
              {item.selectedSize && `${item.selectedSize}`}
              {item.selectedColor && ` • ${item.selectedColor}`}
            </p>
            <p className="text-sm mt-1">
              {item.quantity} x {formatPrice(item.product.price)}
            </p>
          </div>
        </div>
      ))}
    </div>

    <div className="space-y-2 pt-4 border-t border-border">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Ongkir</span>
        <span>{shipping === 0 ? <span className="text-accent">Gratis</span> : formatPrice(shipping)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">PPN (11%)</span>
        <span>{formatPrice(tax)}</span>
      </div>
      <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  </div>
);

export default CheckoutPage;
