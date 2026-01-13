import { Building2, Shield, Headphones, Award, ArrowRight } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { getFeaturedProducts, getNewArrivals, getTopSelling } from '../data/products';

interface HomePageProps {
  onNavigate: (page: string, productId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const topSelling = getTopSelling();

  const corporateClients = [
    'Microsoft', 'IBM', 'Cisco', 'Oracle', 'SAP', 'Adobe'
  ];

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider onContactClick={() => onNavigate('contact')} />

      {/* Why Choose Us Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="mb-2">Enterprise Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Tailored IT solutions for corporate environments
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="mb-2">Extended Warranty</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive coverage and support plans
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Headphones className="h-8 w-8" />
              </div>
              <h3 className="mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">
                Dedicated account managers for corporate clients
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="mb-2">Trusted Partner</h3>
              <p className="text-sm text-muted-foreground">
                15+ years serving Fortune 500 companies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl mb-2">Featured Corporate Products</h2>
              <p className="text-muted-foreground">Premium selections for business excellence</p>
            </div>
            <Button
              onClick={() => onNavigate('products')}
              variant="outline"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(id) => onNavigate('product-detail', id)}
                onGetQuote={() => onNavigate('contact')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl mb-2">New Arrivals</h2>
              <p className="text-muted-foreground">Latest additions to our enterprise catalog</p>
            </div>
            <Button
              onClick={() => onNavigate('products')}
              variant="outline"
            >
              Explore More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(id) => onNavigate('product-detail', id)}
                onGetQuote={() => onNavigate('contact')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Selling */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl mb-2">Top Selling for Businesses</h2>
              <p className="text-muted-foreground">Most popular choices among corporate clients</p>
            </div>
            <Button
              onClick={() => onNavigate('products')}
              variant="outline"
            >
              See All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topSelling.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(id) => onNavigate('product-detail', id)}
                onGetQuote={() => onNavigate('contact')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Trusted by Corporate Clients Worldwide</h2>
            <p className="text-gray-200">Powering productivity for leading organizations</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {corporateClients.map((client) => (
              <div
                key={client}
                className="bg-white/10 rounded-lg p-6 flex items-center justify-center h-24 backdrop-blur-sm"
              >
                <span className="text-xl font-semibold">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Upgrade Your Business Technology?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Get in touch with our sales team for custom quotes and enterprise pricing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('contact')}
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              Contact Sales Team
            </Button>
            <Button
              onClick={() => onNavigate('products')}
              variant="outline"
              size="lg"
            >
              Browse Products
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
