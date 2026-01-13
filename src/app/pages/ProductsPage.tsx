import { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { products, categories } from '../data/products';

interface ProductsPageProps {
  onNavigate: (page: string, productId?: string) => void;
  initialCategory?: string;
  initialSubcategory?: string;
}

export function ProductsPage({ onNavigate, initialCategory, initialSubcategory }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(initialSubcategory || 'All');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (selectedCategory === 'All') return true;
      if (selectedSubcategory === 'All') {
        return product.category === selectedCategory;
      }
      return product.category === selectedCategory && product.subcategory === selectedSubcategory;
    });
  }, [selectedCategory, selectedSubcategory]);

  const currentCategoryData = useMemo(() => {
    if (selectedCategory === 'All') return null;
    const key = Object.keys(categories).find(
      k => categories[k as keyof typeof categories].name === selectedCategory
    );
    return key ? categories[key as keyof typeof categories] : null;
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl mb-4">
            {selectedSubcategory !== 'All' 
              ? selectedSubcategory 
              : selectedCategory !== 'All' 
              ? selectedCategory 
              : 'All Products'}
          </h1>
          <p className="text-gray-200">
            Professional IT hardware solutions for your business needs
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-card border border-border rounded-lg p-6">
              <h3 className="mb-4">Categories</h3>
              
              <div className="space-y-1 mb-6">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSubcategory('All');
                  }}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    selectedCategory === 'All'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-secondary'
                  }`}
                >
                  All Products
                </button>
                
                {Object.entries(categories).map(([key, cat]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setSelectedSubcategory('All');
                    }}
                    className={`w-full text-left px-3 py-2 rounded transition-colors ${
                      selectedCategory === cat.name && selectedSubcategory === 'All'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Subcategories */}
              {currentCategoryData && (
                <div>
                  <h4 className="text-sm text-muted-foreground mb-3">Subcategories</h4>
                  <div className="space-y-1">
                    {currentCategoryData.subcategories.map((subcat) => (
                      <button
                        key={subcat}
                        onClick={() => setSelectedSubcategory(subcat)}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          selectedSubcategory === subcat
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-secondary'
                        }`}
                      >
                        {subcat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <Button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              variant="outline"
              className="w-full"
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Mobile Filters Dropdown */}
          {mobileFiltersOpen && (
            <div className="lg:hidden mb-6 bg-card border border-border rounded-lg p-4">
              <h3 className="mb-4">Categories</h3>
              
              <div className="space-y-1 mb-6">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSubcategory('All');
                    setMobileFiltersOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    selectedCategory === 'All'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-secondary'
                  }`}
                >
                  All Products
                </button>
                
                {Object.entries(categories).map(([key, cat]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setSelectedSubcategory('All');
                      setMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded transition-colors ${
                      selectedCategory === cat.name
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {currentCategoryData && (
                <div>
                  <h4 className="text-sm text-muted-foreground mb-3">Subcategories</h4>
                  <div className="space-y-1">
                    {currentCategoryData.subcategories.map((subcat) => (
                      <button
                        key={subcat}
                        onClick={() => {
                          setSelectedSubcategory(subcat);
                          setMobileFiltersOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          selectedSubcategory === subcat
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-secondary'
                        }`}
                      >
                        {subcat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No products found in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={(id) => onNavigate('product-detail', id)}
                    onGetQuote={() => onNavigate('contact')}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
