import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo';
import { portfolioItems } from '../../data/portfolio';
import type { PortfolioItem } from '../../data/portfolio';

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'personal', name: 'Personal Branding' },
    { id: 'product', name: 'Product' },
    { id: 'event', name: 'Event' },
    { id: 'family', name: 'Family' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <Seo
        title="Photography Portfolio | Our Best Work"
        description="Explore our photography portfolio featuring personal branding, product photography, event coverage, and family portraits."
        url="/portfolio"
      />
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">Our Portfolio</h1>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-4">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item: PortfolioItem) => (
              <div key={item.id} className="group cursor-pointer">
                <Link to={`/portfolio/${item.slug}`}>
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                      <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Portfolio;
