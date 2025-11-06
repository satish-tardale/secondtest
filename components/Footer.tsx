
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-custom-purple-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Shree Shree Tribhanglalita Krushnakali Yogmaya Mandir</h3>
            <p className="text-gray-300">
              A sacred place for spiritual growth and divine connection
            </p>
          </div>
          
          {/* Column 2: Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Information</h3>
            <ul className="space-y-2 text-gray-300">
              <li><strong>Email:</strong> temple@example.com</li>
              <li><strong>Mobile:</strong> +91 1234567890</li>
              <li><strong>Location:</strong> Temple Address, City, State</li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-xl font-bold mb-4">Support Our Cause</h3>
            <p className="text-gray-300 mb-4">
              Your donations help us serve the community better
            </p>
            <a href="#donate" className="inline-block bg-custom-pink-button text-custom-purple-dark font-bold py-3 px-6 rounded-lg hover:bg-white transition-colors duration-300">
              Donate Now
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-custom-purple-light py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Shree Shree Tribhanglalita Krushnakali Yogmaya Mandir. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
