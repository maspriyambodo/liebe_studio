import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo';
import Button from '../../components/ui/Button';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Personal Branding Photography',
      description: 'Professional headshots and personal branding photos that showcase your unique personality and professional image.',
      price: 'Starting from Rp 500.000',
      features: ['On-location shooting', '5 edited photos', 'High resolution files', 'Online gallery'],
    },
    {
      title: 'Product Photography',
      description: 'High-quality product photos that make your items look their best for marketing and sales.',
      price: 'Starting from Rp 300.000',
      features: ['Studio setup', '10 product photos', 'Commercial usage rights', 'Fast turnaround'],
    },
    {
      title: 'Event Coverage',
      description: 'Capture the special moments at your events, weddings, corporate gatherings, and celebrations.',
      price: 'Starting from Rp 2.000.000',
      features: ['Full day coverage', '50+ edited photos', 'Online gallery', 'Print release'],
    },
  ];

  return (
    <>
      <Seo
        title="Photography Services | Professional Photo Sessions"
        description="Explore our photography services including personal branding, product photography, and event coverage. Book your professional photo session today."
        url="/services"
      />
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">Our Photography Services</h1>
          <div className="grid md:grid-cols-1 gap-8 mb-12">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">{service.title}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-xl font-bold text-blue-600 mb-4">{service.price}</p>
                <ul className="mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button>Book Now</Button>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Ready to Book Your Session?</h2>
            <p className="mb-6">Contact us today to discuss your photography needs and get a custom quote.</p>
            <Link to="/contact">
              <Button size="lg">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
