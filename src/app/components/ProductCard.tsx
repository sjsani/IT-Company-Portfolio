import { ArrowRight, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onViewDetails: (productId: string) => void;
  onGetQuote: () => void;
}

export function ProductCard({ product, onViewDetails, onGetQuote }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.newArrival && (
          <span className="absolute top-3 left-3 bg-accent text-white px-3 py-1 text-xs rounded-full">
            New Arrival
          </span>
        )}
        {product.topSelling && (
          <span className="absolute top-3 right-3 bg-primary text-white px-3 py-1 text-xs rounded-full">
            Top Selling
          </span>
        )}
      </div>

      <CardContent className="p-5">
        <div className="mb-2">
          <span className="text-xs text-muted-foreground">{product.subcategory || product.category}</span>
        </div>
        <h3 className="mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        
        {/* Key Specs */}
        <div className="space-y-1 mb-4">
          {product.specs.processor && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">CPU:</span> {product.specs.processor}
            </p>
          )}
          {product.specs.ram && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">RAM:</span> {product.specs.ram}
            </p>
          )}
          {product.specs.storage && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Storage:</span> {product.specs.storage}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-primary">{product.price}</span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex gap-2">
        <Button
          onClick={() => onViewDetails(product.id)}
          variant="outline"
          className="flex-1"
        >
          <FileText className="mr-2 h-4 w-4" />
          View Details
        </Button>
        <Button
          onClick={onGetQuote}
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          Get Quote
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
