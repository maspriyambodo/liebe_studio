import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Seo from '../../seo/Seo';
import { getPortfolioBySlug } from '../../data/portfolio';
import Button from '../../components/ui/Button';

const PortfolioDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getPortfolioBySlug(slug) : null;

  if (!item) {
    return (
      <div className="py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-8">Portfolio Item Not Found</h1>
        <Link to="/portfolio">
          <Button>Back to Portfolio</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo
        title={`${item.title} | Photography Portfolio`}
        description={item.description}
        url={`/portfolio/${item.slug}`}
        image={item.images[0]}
      />
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/portfolio" className="inline-block mb-8">
            <Button variant="outline">← Back to Portfolio</Button>
          </Link>

          <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
          <p className="text-gray-600 mb-8">{item.description}</p>

          {item.story && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">The Story</h2>
              <p className="text-lg leading-relaxed">{item.story}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {item.images.map((image, index) => (
              <div key={index} className="aspect-square">
                <img
                  src={image}
                  alt={`${item.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Ready for Your Own Session?</h2>
            <p className="mb-6">Let's create something beautiful together.</p>
            <Link to="/contact">
              <Button size="lg">Book Your Session</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PortfolioDetail;
