import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../seo/Seo';
import Button from '../../components/ui/Button';

const About: React.FC = () => {
  return (
    <>
      <Seo
        title="About Us | Professional Photographer"
        description="Learn about our passion for photography and our commitment to capturing your most important moments with creativity and professionalism."
        url="/about"
      />
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-12">About Me</h1>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Passionate About Capturing Life's Moments</h2>
              <p className="text-gray-600 mb-6">
                With over 5 years of experience in professional photography, I specialize in creating
                stunning visual stories that capture the essence of your most important moments.
                Whether it's a corporate headshot, product photography, or a wedding celebration,
                I bring creativity, professionalism, and attention to detail to every shoot.
              </p>
              <p className="text-gray-600 mb-6">
                My approach combines technical expertise with artistic vision to deliver images
                that not only look beautiful but also tell your unique story. I believe that
                great photography goes beyond just taking pictures – it's about creating
                lasting memories and powerful visual narratives.
              </p>
            </div>
            <div className="text-center">
              <div className="w-64 h-64 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-lg">Photographer Portrait</span>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-2xl font-semibold mb-8">What I Offer</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">On-Location Service</h3>
                <p>I come to you for maximum convenience and natural, authentic results.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Professional Editing</h3>
                <p>Every image is carefully edited to perfection with attention to detail.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Fast Turnaround</h3>
                <p>Quick delivery of high-quality images so you can share your memories sooner.</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Let's Work Together</h2>
            <p className="mb-8">Ready to capture your story? I'd love to hear about your project.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/portfolio">
                <Button size="lg">View My Work</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">Get in Touch</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
