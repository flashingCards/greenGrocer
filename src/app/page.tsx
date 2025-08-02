'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col min-h-screen">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="flex-grow">
        <section className="text-center py-12 px-4 bg-gradient-to-b from-primary/10 to-background">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground tracking-tight">Fresh Groceries, Delivered Fast</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The best quality products from local farms to your door.
          </p>
        </section>

        <section className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {categories.map(category => (
                    <Button 
                        key={category} 
                        variant={selectedCategory === category ? 'default' : 'outline'}
                        onClick={() => setSelectedCategory(category)}
                        className={cn('capitalize transition-all duration-200')}
                    >
                        {category}
                    </Button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
              {filteredProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
