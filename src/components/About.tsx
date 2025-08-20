import React from 'react';
import { MapPin, Calendar, User } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Info cards */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-900/50 to-black/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-colors">
              <div className="flex items-center mb-4">
                <User className="w-8 h-8 text-purple-400 mr-3" />
                <h3 className="text-xl font-semibold text-white">Personal Info</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <Calendar className="w-5 h-5 text-purple-400 mr-3" />
                  <span>22 Years Old</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-5 h-5 text-purple-400 mr-3" />
                  <span>Kochi, Kerala</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900/50 to-black/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-4">What I Do</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full mr-3"></div>
                  <span className="text-gray-300">Creative Graphics Design</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full mr-3"></div>
                  <span className="text-gray-300">Modern Web Development</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full mr-3"></div>
                  <span className="text-gray-300">Strategic Digital Marketing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Description */}
          <div className="space-y-6">
            <div className="text-lg text-gray-300 leading-relaxed">
              <p className="mb-6">
                Hello! I'm <span className="text-purple-400 font-semibold">Tricky</span>, a passionate creative professional based in the beautiful city of Kochi, Kerala. At just 22 years old, I've already developed expertise in multiple digital disciplines that help businesses thrive in today's competitive landscape.
              </p>
              
              <p className="mb-6">
                My journey combines the art of <span className="text-purple-400">visual storytelling</span> through graphics design, the precision of <span className="text-purple-400">modern web development</span>, and the strategy behind effective <span className="text-purple-400">digital marketing campaigns</span>.
              </p>
              
              <p>
                I believe in creating experiences that not only look amazing but also drive real results for my clients. Whether it's designing a captivating brand identity, building a responsive website, or crafting a digital marketing strategy, I approach every project with creativity, technical excellence, and strategic thinking.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                Creative Problem Solver
              </span>
              <span className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                Tech Enthusiast
              </span>
              <span className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                Results Driven
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;