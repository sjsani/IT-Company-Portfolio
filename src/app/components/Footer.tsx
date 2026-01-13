import { Laptop, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string, category?: string, subcategory?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Laptop className="h-8 w-8 mr-2" />
              <span className="text-xl font-semibold">TechCorp Solutions</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted partner for enterprise IT hardware and corporate technology solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 text-lg">Products</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('products', 'Laptops')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Laptops
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'PCs')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Desktop PCs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'Components')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Components
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'Accessories')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  123 Business Park, Tech District,<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-300 hover:text-white transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0" />
                <a href="mailto:sales@techcorp.com" className="text-gray-300 hover:text-white transition-colors">
                  sales@techcorp.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} TechCorp Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
