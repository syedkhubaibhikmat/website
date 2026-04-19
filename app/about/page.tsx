'use client';

import { motion } from 'framer-motion';
import { Users, Target, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About TechCraft Solutions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're a team of passionate engineers and designers building the future of software development.
          </p>
        </motion.div>

        {/* Company Story */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-gray-300 mb-4">
                Founded in 2020, TechCraft Solutions emerged from a simple belief: that great software can transform any business. Our founders, experienced engineers from leading tech companies, saw too many businesses struggling with outdated systems and inefficient processes.
              </p>
              <p className="text-gray-300 mb-4">
                We started as a small team of five, focusing on custom web applications for local businesses. Word spread quickly about our commitment to quality, transparent communication, and delivering solutions that actually solve real problems.
              </p>
              <p className="text-gray-300">
                Today, we've grown to serve startups, SMEs, and enterprise clients across industries, from healthcare to logistics, fintech to e-commerce. But our core values remain the same: excellence in engineering, genuine partnership with our clients, and a relentless focus on results.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-800 rounded-lg p-8 border border-gray-700"
          >
            <div className="flex items-center mb-6">
              <Target className="text-blue-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="text-gray-300 text-lg">
              To empower businesses with custom software solutions that drive growth, efficiency, and competitive advantage. We believe technology should serve human needs, not the other way around.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-800 rounded-lg p-8 border border-gray-700"
          >
            <div className="flex items-center mb-6">
              <Award className="text-blue-400 mr-3" size={32} />
              <h3 className="text-2xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="text-gray-300 text-lg">
              A world where every business, regardless of size, has access to enterprise-grade software solutions. We're building the bridge between cutting-edge technology and practical business needs.
            </p>
          </motion.div>
        </div>

        {/* Why Clients Trust Us */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Why Clients Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Our engineers average 8+ years of experience across modern technologies and frameworks.'
              },
              {
                icon: Heart,
                title: 'Client-First Approach',
                description: 'We prioritize your business goals and maintain transparent communication throughout the project.'
              },
              {
                icon: Award,
                title: 'Proven Results',
                description: 'Our solutions have helped clients increase efficiency by 40% and reduce costs by 25% on average.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Working Philosophy */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Our Working Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Collaborative Partnership',
                'Agile Development',
                'Quality First',
                'Continuous Innovation'
              ].map((philosophy) => (
                <div key={philosophy} className="bg-black/20 rounded-lg p-4">
                  <h4 className="text-white font-semibold">{philosophy}</h4>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center bg-gray-800 rounded-lg p-8 border border-gray-700"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your project and see how we can help bring your vision to life.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </div>
  );
}