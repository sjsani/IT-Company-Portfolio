import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { getProductById } from '../data/products';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string) => void;
  onBack: () => void;
}

export function ProductDetailPage({ productId, onNavigate, onBack }: ProductDetailPageProps) {
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Product Not Found</h2>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-secondary py-4 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="bg-secondary rounded-lg overflow-hidden mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto"
              />
            </div>
            {product.newArrival && (
              <span className="inline-block bg-accent text-white px-3 py-1 text-sm rounded-full mr-2 mb-2">
                New Arrival
              </span>
            )}
            {product.topSelling && (
              <span className="inline-block bg-primary text-white px-3 py-1 text-sm rounded-full mb-2">
                Top Selling
              </span>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-muted-foreground">
                {product.category} / {product.subcategory}
              </span>
            </div>
            
            <h1 className="text-4xl mb-4">{product.name}</h1>
            
            <div className="mb-6">
              <span className="text-3xl text-primary">{product.price}</span>
            </div>

            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                onClick={() => onNavigate('contact')}
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                Get Quote
              </Button>
              <Button
                onClick={() => onNavigate('contact')}
                variant="outline"
                size="lg"
                className="flex-1"
              >
                Contact Sales
              </Button>
            </div>

            {/* Quick Contact */}
            <Card className="bg-secondary border-0 mb-8">
              <CardContent className="p-6">
                <h3 className="mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 mr-3 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Call us</p>
                      <a href="tel:+1234567890" className="font-medium hover:text-primary">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email us</p>
                      <a href="mailto:sales@techcorp.com" className="font-medium hover:text-primary">
                        sales@techcorp.com
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-12">
          <h2 className="text-3xl mb-6">Technical Specifications</h2>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {Object.entries(product.specs).map(([key, value]) => {
                  if (!value) return null;
                  return (
                    <div
                      key={key}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="font-medium capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="md:col-span-2 text-muted-foreground">
                        {value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Corporate Benefits */}
        <div className="mt-12 bg-primary text-primary-foreground rounded-lg p-8">
          <h2 className="text-3xl mb-6">Why Choose This for Your Business?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="mb-2">Enterprise Support</h4>
              <p className="text-gray-200">
                Dedicated account manager and priority technical support for your business
              </p>
            </div>
            <div>
              <h4 className="mb-2">Volume Pricing</h4>
              <p className="text-gray-200">
                Special discounts available for bulk orders and corporate contracts
              </p>
            </div>
            <div>
              <h4 className="mb-2">Flexible Payment</h4>
              <p className="text-gray-200">
                Corporate invoicing, leasing options, and flexible payment terms
              </p>
            </div>
            <div>
              <h4 className="mb-2">Fast Deployment</h4>
              <p className="text-gray-200">
                Quick turnaround times for large orders with custom configuration options
              </p>
            </div>
            <div>
              <h4 className="mb-2">Extended Warranty</h4>
              <p className="text-gray-200">
                Premium warranty options with on-site service and replacement guarantees
              </p>
            </div>
            <div>
              <h4 className="mb-2">Asset Management</h4>
              <p className="text-gray-200">
                Complete tracking and management support for your IT asset inventory
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-12 text-center bg-secondary rounded-lg p-8">
          <h2 className="text-3xl mb-4">Ready to Order?</h2>
          <p className="text-muted-foreground mb-6 text-lg">
            Contact our sales team for a custom quote tailored to your business needs
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            size="lg"
            className="bg-primary hover:bg-primary/90"
          >
            Contact Sales Team
          </Button>
        </div>
      </div>
    </div>
  );
}
