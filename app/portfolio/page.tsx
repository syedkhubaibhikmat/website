'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'MediCare Pro - Healthcare Management System',
      description: 'Comprehensive patient management platform for a leading healthcare network, streamlining appointment scheduling and medical record management.',
      image: '/placeholder-healthcare.jpg',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'HIPAA Compliant'],
      category: 'Healthcare',
      problem: 'Inefficient paper-based patient records and appointment scheduling causing delays and errors.',
      solution: 'Built a secure, cloud-based platform with real-time appointment booking, electronic health records, and automated billing.',
      outcomes: 'Reduced appointment no-shows by 40%, improved patient satisfaction scores by 35%, HIPAA compliant.',
      link: '/portfolio/healthcare-management'
    },
    {
      title: 'FinFlow - FinTech Payment Platform',
      description: 'Next-generation payment processing platform handling millions in transactions with advanced fraud detection and compliance features.',
      image: '/placeholder-fintech.jpg',
      technologies: ['Next.js', 'Python', 'Redis', 'Stripe API', 'PCI DSS'],
      category: 'FinTech',
      problem: 'Legacy payment systems unable to handle growing transaction volumes and regulatory requirements.',
      solution: 'Developed a scalable microservices architecture with real-time fraud detection and automated compliance reporting.',
      outcomes: 'Processed 10M+ transactions monthly, reduced fraud losses by 60%, achieved 99.99% uptime.',
      link: '/portfolio/fintech-platform'
    },
    {
      title: 'LogiChain - Logistics Optimization Platform',
      description: 'AI-powered logistics platform for a major shipping company, optimizing routes and reducing delivery times across 50+ cities.',
      image: '/placeholder-logistics.jpg',
      technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL', 'Google Maps API'],
      category: 'Logistics',
      problem: 'Manual route planning leading to inefficient deliveries and increased fuel costs.',
      solution: 'Implemented machine learning algorithms for dynamic route optimization and real-time tracking dashboard.',
      outcomes: 'Reduced delivery times by 25%, decreased fuel costs by 15%, improved on-time delivery rate to 98%.',
      link: '/portfolio/logistics-platform'
    },
    {
      title: 'ShopFlow - E-commerce Marketplace',
      description: 'High-performance e-commerce platform for a fashion retailer, featuring advanced product search and personalized recommendations.',
      image: '/placeholder-ecommerce.jpg',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'Elasticsearch', 'Stripe'],
      category: 'E-commerce',
      problem: 'Outdated e-commerce site with poor user experience and high cart abandonment rates.',
      solution: 'Built a modern, mobile-first platform with AI-powered product recommendations and streamlined checkout.',
      outcomes: 'Increased conversion rate by 45%, reduced cart abandonment by 30%, boosted mobile sales by 60%.',
      link: '/portfolio/ecommerce-marketplace'
    },
    {
      title: 'BizOps - Enterprise Resource Planning',
      description: 'Custom ERP system for a manufacturing company, integrating inventory, HR, and financial management into a unified platform.',
      image: '/placeholder-erp.jpg',
      technologies: ['React', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
      category: 'Business Systems',
      problem: 'Disconnected systems causing data silos and inefficient business processes.',
      solution: 'Developed a comprehensive ERP with real-time dashboards, automated workflows, and mobile access.',
      outcomes: 'Streamlined operations across 5 departments, reduced reporting time by 70%, improved decision-making speed.',
      link: '/portfolio/enterprise-erp'
    },
    {
      title: 'EduLearn - Learning Management System',
      description: 'Scalable LMS platform for corporate training programs, featuring interactive courses and progress analytics.',
      image: '/placeholder-lms.jpg',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS S3', 'Video.js'],
      category: 'Education',
      problem: 'Ineffective training programs with poor engagement and tracking capabilities.',
      solution: 'Created an interactive LMS with gamification, progress tracking, and comprehensive analytics.',
      outcomes: 'Increased course completion rates by 55%, improved knowledge retention by 40%, reduced training costs.',
      link: '/portfolio/learning-management'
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
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our recent projects and see how we've helped businesses succeed
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:bg-gray-700 transition-colors"
            >
              <div className="relative h-48 bg-gray-700">
                {/* Placeholder for project image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">
                    {project.title.split(' ')[0]}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-blue-400 font-semibold mb-2">Problem:</h4>
                  <p className="text-gray-300 text-sm mb-3">{project.problem}</p>

                  <h4 className="text-blue-400 font-semibold mb-2">Solution:</h4>
                  <p className="text-gray-300 text-sm mb-3">{project.solution}</p>

                  <h4 className="text-blue-400 font-semibold mb-2">Outcomes:</h4>
                  <p className="text-gray-300 text-sm">{project.outcomes}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-700 text-gray-300 text-sm rounded border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium"
                >
                  View Case Study
                  <ExternalLink className="ml-1" size={16} />
                </Link>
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
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your ideas and create something extraordinary together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Your Project
          </Link>
        </motion.div>
      </div>
    </div>
  );
}