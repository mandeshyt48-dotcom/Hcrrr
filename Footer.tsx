import { Youtube, Instagram, Facebook, Twitter, MapPin, Phone, Mail, MessageCircle, CreditCard } from 'lucide-react';

export default function Footer() {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#1a1a2e] text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-[#4ecdc4] text-xl font-semibold mb-4">Mandesh YT Store</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Premium clothing brand offering high-quality T-Shirts, Jeans, and Shirts for every
              occasion. Inspired by Amazon & Flipkart designs with seamless shopping experience.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-[#4ecdc4] transition-all duration-300 hover:-translate-y-1"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-[#4ecdc4] transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-[#4ecdc4] transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-[#4ecdc4] transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[#4ecdc4] text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={scrollToTop}
                  className="text-gray-300 hover:text-[#4ecdc4] hover:pl-2 transition-all duration-300"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToProducts}
                  className="text-gray-300 hover:text-[#4ecdc4] hover:pl-2 transition-all duration-300"
                >
                  T-Shirts
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToProducts}
                  className="text-gray-300 hover:text-[#4ecdc4] hover:pl-2 transition-all duration-300"
                >
                  Jeans
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToProducts}
                  className="text-gray-300 hover:text-[#4ecdc4] hover:pl-2 transition-all duration-300"
                >
                  Shirts
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-[#4ecdc4] hover:pl-2 transition-all duration-300">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#4ecdc4] text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Mumbai, India</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>support@mandeshstore.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <MessageCircle className="w-5 h-5 flex-shrink-0" />
                <span>WhatsApp: +91 98765 43210</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#4ecdc4] text-xl font-semibold mb-4">Payment Methods</h3>
            <p className="text-gray-300 mb-4">We accept all major payment methods:</p>
            <div className="flex gap-3 text-3xl text-gray-300">
              <CreditCard className="w-8 h-8" />
              <CreditCard className="w-8 h-8" />
              <CreditCard className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-gray-400">
            &copy; 2024 Mandesh YT Official Store. All rights reserved. | Designed for the YouTube Community
          </p>
        </div>
      </div>
    </footer>
  );
}
