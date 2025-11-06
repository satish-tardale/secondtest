
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-start text-white bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/1015/1920/1080')" }}>
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-custom-purple-medium bg-opacity-75 p-8 md:p-12 rounded-lg max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Join Our Community</h1>
          <p className="text-lg md:text-xl">Be part of our spiritual family</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
