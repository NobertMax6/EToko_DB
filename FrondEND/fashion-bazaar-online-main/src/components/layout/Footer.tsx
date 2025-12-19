import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">
              LUXE<span className="text-accent">.</span>
            </h2>
            <p className="text-primary-foreground/70 mb-6">
              Temukan gaya elegan Anda dengan koleksi fashion premium kami. Kualitas terbaik untuk penampilan terbaik.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Belanja</h3>
            <ul className="space-y-3">
              <li><Link to="/products?category=pria" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Pakaian Pria</Link></li>
              <li><Link to="/products?category=wanita" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Pakaian Wanita</Link></li>
              <li><Link to="/products?category=aksesoris" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Aksesoris</Link></li>
              <li><Link to="/products?category=sepatu" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Sepatu</Link></li>
              <li><Link to="/products?sale=true" className="text-accent hover:text-accent/80 transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Layanan Pelanggan</h3>
            <ul className="space-y-3">
              <li><Link to="/help" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Bantuan</Link></li>
              <li><Link to="/track-order" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Lacak Pesanan</Link></li>
              <li><Link to="/shipping" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Pengiriman</Link></li>
              <li><Link to="/returns" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Pengembalian</Link></li>
              <li><Link to="/size-guide" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Panduan Ukuran</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">
                  Jl. Sudirman No. 123, Jakarta Pusat, Indonesia 10220
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent shrink-0" />
                <span className="text-primary-foreground/70">+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent shrink-0" />
                <span className="text-primary-foreground/70">hello@luxe.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © 2024 LUXE. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">Kebijakan Privasi</Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
