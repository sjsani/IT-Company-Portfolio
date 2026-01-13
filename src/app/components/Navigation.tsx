import { useState } from 'react';
import { Menu, X, ChevronDown, Laptop, Monitor, HardDrive, Package } from 'lucide-react';
import { Button } from './ui/button';
import { categories } from '../data/products';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string, category?: string, subcategory?: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const categoryIcons: Record<string, any> = {
    laptops: Laptop,
    pcs: Monitor,
    components: HardDrive,
    accessories: Package
  };

  const handleProductClick = (category?: string, subcategory?: string) => {
    onNavigate('products', category, subcategory);
    setProductsMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <Laptop className="h-8 w-8 mr-2" />
            <span className="text-xl font-semibold">TechCorp Solutions</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-gray-200 transition-colors ${
                currentPage === 'home' ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              Home
            </button>

            {/* Products Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <button
                className={`flex items-center hover:text-gray-200 transition-colors ${
                  currentPage === 'products' ? 'border-b-2 border-white pb-1' : ''
                }`}
              >
                Products
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>

              {/* Mega Menu Dropdown */}
              {productsMenuOpen && (
                <div className="absolute left-0 mt-2 w-[600px] bg-white text-foreground rounded-lg shadow-2xl p-6">
                  <div className="grid grid-cols-2 gap-6">
                    {Object.entries(categories).map(([key, cat]) => {
                      const Icon = categoryIcons[key];
                      return (
                        <div key={key}>
                          <div className="flex items-center mb-3">
                            <Icon className="h-5 w-5 mr-2 text-primary" />
                            <h3 className="text-primary">{cat.name}</h3>
                          </div>
                          <ul className="space-y-2 ml-7">
                            <li>
                              <button
                                onClick={() => handleProductClick(cat.name)}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                              >
                                All {cat.name}
                              </button>
                            </li>
                            {cat.subcategories.map((subcat) => (
                              <li key={subcat}>
                                <button
                                  onClick={() => handleProductClick(cat.name, subcat)}
                                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {subcat}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 pt-6 border-t border-border">
                    <Button 
                      onClick={() => handleProductClick()}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      View All Products
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigate('about')}
              className={`hover:text-gray-200 transition-colors ${
                currentPage === 'about' ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              About Us
            </button>

            <Button
              onClick={() => onNavigate('contact')}
              variant={currentPage === 'contact' ? 'secondary' : 'outline'}
              className={currentPage === 'contact' ? '' : 'border-white text-white hover:bg-white hover:text-primary'}
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-gray-200"
              >
                Home
              </button>

              <div>
                <button
                  onClick={() => setProductsMenuOpen(!productsMenuOpen)}
                  className="flex items-center justify-between w-full py-2 hover:text-gray-200"
                >
                  Products
                  <ChevronDown className={`h-4 w-4 transition-transform ${productsMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {productsMenuOpen && (
                  <div className="ml-4 mt-2 space-y-3">
                    {Object.entries(categories).map(([key, cat]) => (
                      <div key={key}>
                        <p className="text-sm text-gray-300 mb-2">{cat.name}</p>
                        <div className="ml-3 space-y-2">
                          {cat.subcategories.map((subcat) => (
                            <button
                              key={subcat}
                              onClick={() => handleProductClick(cat.name, subcat)}
                              className="block text-sm text-gray-200 hover:text-white"
                            >
                              {subcat}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-gray-200"
              >
                About Us
              </button>

              <button
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 hover:text-gray-200"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
