'use client';

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Custom Web Development',
      description: 'Modern, scalable web applications built with React, Next.js, and cutting-edge technologies.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Focused', 'Scalable Architecture', 'API Integration'],
      whoFor: 'Startups, SMEs, and enterprises needing custom web solutions',
      deliverables: 'Full-stack web app, API, database design, deployment',
      benefits: 'Increased user engagement, improved conversion rates, scalable growth',
      icon: '🌐'
    },
    {
      title: 'Mobile App Development',
      description: 'Native iOS and Android apps, plus cross-platform solutions using React Native.',
      features: ['iOS & Android', 'Cross-Platform', 'App Store Optimization', 'Offline Support', 'Push Notifications'],
      whoFor: 'Businesses expanding to mobile or needing mobile-first solutions',
      deliverables: 'Native apps, cross-platform apps, backend APIs, app store submission',
      benefits: 'Expanded reach, improved customer engagement, brand loyalty',
      icon: '📱'
    },
    {
      title: 'SaaS Product Development',
      description: 'End-to-end SaaS platform development with subscription management and multi-tenancy.',
      features: ['Multi-tenant Architecture', 'Subscription Management', 'User Analytics', 'Automated Billing', 'Scalable Infrastructure'],
      whoFor: 'Companies launching or scaling SaaS products',
      deliverables: 'SaaS platform, admin dashboard, payment integration, user management',
      benefits: 'Recurring revenue, scalable user base, automated operations',
      icon: '☁️'
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design that creates intuitive, beautiful, and conversion-optimized interfaces.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems'],
      whoFor: 'Any business wanting to improve user experience and conversion',
      deliverables: 'Design system, UI mockups, prototypes, style guide',
      benefits: 'Better user satisfaction, higher conversion rates, reduced development time',
      icon: '🎨'
    },
    {
      title: 'Enterprise Software',
      description: 'Complex enterprise-grade applications with advanced features and integrations.',
      features: ['Enterprise Architecture', 'Legacy System Integration', 'Advanced Security', 'Compliance', 'Custom Workflows'],
      whoFor: 'Large organizations needing complex, integrated software solutions',
      deliverables: 'Enterprise app, system integrations, security audit, documentation',
      benefits: 'Streamlined operations, improved efficiency, competitive advantage',
      icon: '🏢'
    },
    {
      title: 'AI Solutions & Automation',
      description: 'Intelligent systems powered by machine learning and automated business processes.',
      features: ['Machine Learning', 'Process Automation', 'Data Analytics', 'Predictive Modeling', 'Intelligent Chatbots'],
      whoFor: 'Businesses looking to leverage AI for competitive advantage',
      deliverables: 'AI models, automated workflows, analytics dashboards, API integrations',
      benefits: 'Cost reduction, improved decision-making, operational efficiency',
      icon: '🤖'
    },
    {
      title: 'Cloud & DevOps',
      description: 'Scalable cloud infrastructure and automated deployment pipelines.',
      features: ['Cloud Migration', 'CI/CD Pipelines', 'Infrastructure as Code', 'Monitoring', 'Auto-scaling'],
      whoFor: 'Companies needing reliable, scalable infrastructure',
      deliverables: 'Cloud architecture, deployment pipelines, monitoring setup, documentation',
      benefits: '99.9% uptime, faster deployments, reduced infrastructure costs',
      icon: '☁️'
    },
    {
      title: 'Product Discovery & Consulting',
      description: 'Strategic product planning and technical consulting to validate ideas and plan execution.',
      features: ['Market Research', 'Technical Feasibility', 'MVP Planning', 'Technology Selection', 'Roadmap Planning'],
      whoFor: 'Startups and businesses planning new digital products',
      deliverables: 'Product roadmap, technical specifications, MVP scope, technology recommendations',
      benefits: 'Reduced risk, faster time-to-market, validated product-market fit',
      icon: '🔍'
    }
  ];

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
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive software development services to bring your ideas to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 p-8 rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-6">{service.description}</p>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Who it's for:</h4>
                  <p className="text-gray-300 text-sm">{service.whoFor}</p>
                </div>
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Key Features:</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <CheckCircle className="text-green-400 mr-2" size={14} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Benefits:</h4>
                  <p className="text-gray-300 text-sm">{service.benefits}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <a
                  href="/contact"
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium"
                >
                  Get Started
                  <ArrowRight className="ml-2" size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16 bg-gray-800 rounded-lg p-8 border border-gray-700"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your requirements and create something amazing together.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </div>
  );
}