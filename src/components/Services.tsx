import React from 'react';
import { Palette, Code, TrendingUp, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Palette className="w-12 h-12 text-purple-400" />,
      title: "Graphics Design",
      description: "Creating visually stunning designs that capture your brand's essence and communicate your message effectively.",
      features: ["Logo Design", "Brand Identity", "Print Design", "Digital Graphics", "UI/UX Design"]
    },
    {
      icon: <Code className="w-12 h-12 text-purple-400" />,
      title: "Web Development",
      description: "Building modern, responsive websites and web applications that provide exceptional user experiences.",
      features: ["Responsive Design", "React Development", "Full-Stack Solutions", "E-commerce Sites", "Performance Optimization"]
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-purple-400" />,
      title: "Digital Marketing",
      description: "Developing strategic digital marketing campaigns that drive engagement and deliver measurable results.",
      features: ["Social Media Marketing", "SEO Optimization", "Content Strategy", "Analytics & Reporting", "Brand Growth"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-black to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I offer comprehensive digital solutions that help businesses establish their online presence and achieve their goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-purple-900/30 to-black/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-2xl flex items-center justify-center mb-4 group-hover:from-purple-500/30 group-hover:to-purple-700/30 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-gray-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="group/btn flex items-center text-purple-400 font-medium hover:text-white transition-colors">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;