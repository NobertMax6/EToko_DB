import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { products as initialProducts, categories, formatPrice } from '@/data/products';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  DollarSign,
  Eye
} from 'lucide-react';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Product form state
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    description: '',
    category: '',
    stock: '',
    imageUrl: '',
  });

  if (!user || !isAdmin) {
    navigate('/auth');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetProductForm = () => {
    setProductForm({
      name: '',
      price: '',
      originalPrice: '',
      description: '',
      category: '',
      stock: '',
      imageUrl: '',
    });
    setEditingProduct(null);
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      description: product.description,
      category: product.category,
      stock: product.stock.toString(),
      imageUrl: product.images[0],
    });
    setIsProductDialogOpen(true);
  };

  const handleSaveProduct = () => {
    if (!productForm.name || !productForm.price || !productForm.category || !productForm.stock) {
      toast.error('Mohon lengkapi semua field yang wajib!');
      return;
    }

    if (editingProduct) {
      // Update existing product
      setProducts(prev => prev.map(p => 
        p.id === editingProduct.id 
          ? {
              ...p,
              name: productForm.name,
              price: parseInt(productForm.price),
              originalPrice: productForm.originalPrice ? parseInt(productForm.originalPrice) : undefined,
              description: productForm.description,
              category: productForm.category,
              stock: parseInt(productForm.stock),
              images: [productForm.imageUrl || p.images[0]],
            }
          : p
      ));
      toast.success('Produk berhasil diperbarui!');
    } else {
      // Add new product
      const newProduct: Product = {
        id: `product-${Date.now()}`,
        name: productForm.name,
        price: parseInt(productForm.price),
        originalPrice: productForm.originalPrice ? parseInt(productForm.originalPrice) : undefined,
        description: productForm.description,
        category: productForm.category,
        stock: parseInt(productForm.stock),
        images: [productForm.imageUrl || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'],
        rating: 0,
        reviewCount: 0,
        isNew: true,
        createdAt: new Date().toISOString(),
      };
      setProducts(prev => [newProduct, ...prev]);
      toast.success('Produk berhasil ditambahkan!');
    }

    setIsProductDialogOpen(false);
    resetProductForm();
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      toast.success('Produk berhasil dihapus!');
    }
  };

  const stats = [
    { label: 'Total Produk', value: products.length, icon: Package, color: 'text-blue-500' },
    { label: 'Total Pesanan', value: 156, icon: ShoppingCart, color: 'text-green-500' },
    { label: 'Total Pendapatan', value: formatPrice(45680000), icon: DollarSign, color: 'text-accent' },
    { label: 'Pengunjung Hari Ini', value: 1243, icon: Eye, color: 'text-purple-500' },
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Produk', icon: Package },
    { id: 'orders', label: 'Pesanan', icon: ShoppingCart },
    { id: 'users', label: 'Pengguna', icon: Users },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border shrink-0">
        <div className="p-6 border-b border-border">
          <h1 className="font-display text-2xl font-bold">
            LUXE<span className="text-accent">.</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Admin Panel</p>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-secondary'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-medium">
              {user.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            <LogOut size={18} />
            Keluar
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold capitalize">{activeTab}</h2>
              <p className="text-muted-foreground">
                {activeTab === 'dashboard' && 'Selamat datang di panel admin'}
                {activeTab === 'products' && 'Kelola semua produk toko'}
                {activeTab === 'orders' && 'Lihat dan kelola pesanan'}
                {activeTab === 'users' && 'Kelola pengguna toko'}
                {activeTab === 'settings' && 'Pengaturan toko'}
              </p>
            </div>
            <Button variant="outline" onClick={() => navigate('/')}>
              Lihat Toko
            </Button>
          </div>
        </header>

        <div className="p-6">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className={stat.color} size={24} />
                      <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent orders */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-display text-lg font-bold mb-4">Pesanan Terbaru</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID Pesanan</TableHead>
                      <TableHead>Pelanggan</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tanggal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: 'LUXE-12345', customer: 'John Doe', total: 899000, status: 'Diproses', date: '2024-01-20' },
                      { id: 'LUXE-12344', customer: 'Jane Smith', total: 1599000, status: 'Dikirim', date: '2024-01-19' },
                      { id: 'LUXE-12343', customer: 'Bob Wilson', total: 459000, status: 'Selesai', date: '2024-01-18' },
                    ].map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>{formatPrice(order.total)}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            order.status === 'Selesai' ? 'bg-green-100 text-green-800' :
                            order.status === 'Dikirim' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status}
                          </span>
                        </TableCell>
                        <TableCell>{order.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Products */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative max-w-md flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    placeholder="Cari produk..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={isProductDialogOpen} onOpenChange={(open) => {
                  setIsProductDialogOpen(open);
                  if (!open) resetProductForm();
                }}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus size={18} />
                      Tambah Produk
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>
                        {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nama Produk *</Label>
                          <Input
                            id="name"
                            value={productForm.name}
                            onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                            placeholder="Nama produk"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">Kategori *</Label>
                          <Select
                            value={productForm.category}
                            onValueChange={(value) => setProductForm({...productForm, category: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.slug}>
                                  {cat.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Harga *</Label>
                          <Input
                            id="price"
                            type="number"
                            value={productForm.price}
                            onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                            placeholder="499000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="originalPrice">Harga Asli (Opsional)</Label>
                          <Input
                            id="originalPrice"
                            type="number"
                            value={productForm.originalPrice}
                            onChange={(e) => setProductForm({...productForm, originalPrice: e.target.value})}
                            placeholder="599000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="stock">Stok *</Label>
                          <Input
                            id="stock"
                            type="number"
                            value={productForm.stock}
                            onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                            placeholder="50"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="imageUrl">URL Gambar</Label>
                        <Input
                          id="imageUrl"
                          value={productForm.imageUrl}
                          onChange={(e) => setProductForm({...productForm, imageUrl: e.target.value})}
                          placeholder="https://..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Deskripsi</Label>
                        <Textarea
                          id="description"
                          value={productForm.description}
                          onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                          placeholder="Deskripsi produk..."
                          rows={4}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-4">
                      <Button variant="outline" onClick={() => setIsProductDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button onClick={handleSaveProduct}>
                        {editingProduct ? 'Simpan Perubahan' : 'Tambah Produk'}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produk</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Stok</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-16 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium">{product.name}</p>
                              {product.isNew && (
                                <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                                  NEW
                                </span>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{product.category}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{formatPrice(product.price)}</p>
                            {product.originalPrice && (
                              <p className="text-sm text-muted-foreground line-through">
                                {formatPrice(product.originalPrice)}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={product.stock < 10 ? 'text-destructive' : ''}>
                            {product.stock}
                          </span>
                        </TableCell>
                        <TableCell>
                          {product.rating} ({product.reviewCount})
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditDialog(product)}
                            >
                              <Edit size={16} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Menampilkan {filteredProducts.length} dari {products.length} produk
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled>
                      <ChevronLeft size={16} />
                    </Button>
                    <Button variant="outline" size="sm" disabled>
                      <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeTab === 'orders' && (
            <div className="bg-card rounded-xl border border-border p-6">
              <p className="text-muted-foreground text-center py-8">
                Halaman pesanan akan menampilkan daftar pesanan dari pelanggan.
              </p>
            </div>
          )}

          {/* Users */}
          {activeTab === 'users' && (
            <div className="bg-card rounded-xl border border-border p-6">
              <p className="text-muted-foreground text-center py-8">
                Halaman pengguna akan menampilkan daftar pengguna terdaftar.
              </p>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="bg-card rounded-xl border border-border p-6">
              <p className="text-muted-foreground text-center py-8">
                Pengaturan toko dapat dikonfigurasi di sini.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
