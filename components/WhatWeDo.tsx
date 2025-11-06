
import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
}

const services: ServiceCardProps[] = [
  {
    title: 'Daily Puja & Aarti',
    description: 'We conduct daily morning and evening prayers to invoke divine blessings. Join us in these sacred rituals and experience spiritual tranquility.',
  },
  {
    title: 'Spiritual Education',
    description: 'Learn ancient wisdom through our regular spiritual classes, discourses, and workshops. Deepen your understanding of dharma and spiritual practices.',
  },
  {
    title: 'Community Service',
    description: 'We organize food distribution, medical camps, and educational support for the underprivileged. Serve humanity as a form of worship.',
  },
  {
    title: 'Festival Celebrations',
    description: 'Celebrate major Hindu festivals with grand arrangements and devotional fervor. Experience the joy of cultural and spiritual togetherness.',
  },
  {
    title: 'Meditation Sessions',
    description: 'Regular meditation and yoga sessions to promote mental peace, physical well-being, and a deeper connection with your inner self.',
  },
  {
    title: 'Sacred Ceremonies',
    description: 'We perform various pujas, havans, and samskaras for families and individuals, following traditional Vedic procedures for auspicious beginnings.',
  },
];

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-custom-pink-border">
    <h3 className="text-2xl font-semibold text-custom-purple-dark mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const WhatWeDo: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-custom-pink-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-custom-purple-dark">What We Do</h2>
          <div className="w-24 h-1 bg-custom-pink-accent mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
