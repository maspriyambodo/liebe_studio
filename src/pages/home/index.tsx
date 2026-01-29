import React from 'react';
import Hero from '../../components/shared/Hero';
import Seo from '../../seo/Seo';

const Home: React.FC = () => {
  return (
    <>
      <Seo
        title="Professional Photography Services | On-Location Photography"
        description="Capture your best moments with our professional photography services. Specializing in personal branding, product photography, and event coverage."
        url="/"
      />
      <Hero
        title="Professional Photography Services"
        subtitle="On-location photography for personal branding, products, and events"
        ctaText="Book Your Session"
        ctaLink="/contact"
      />
      <section className="py-24 px-4 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional photography services tailored to bring your vision to life
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Personal Branding</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional headshots and personal branding photography that captures your unique personality and professional image.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Product Photography</h3>
              <p className="text-gray-600 leading-relaxed">
                High-quality product photos that showcase your items beautifully and drive sales for your business.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10m0 0l-2-2m2 2l2-2m2 2V9a2 2 0 00-2-2H9a2 2 0 00-2 2v6.01" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Event Coverage</h3>
              <p className="text-gray-600 leading-relaxed">
                Capture memorable moments at your events with professional photography that tells your story.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
