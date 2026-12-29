import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-14 pb-16 md:pt-20 md:pb-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/20" />
      
      {/* Animated Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-200 dark:bg-purple-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="block">Empowering Youth with</span>
              <span className="text-gradient">IT Excellence</span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              An unofficial student-built portfolio demonstration of a course catalog, campus directory and secure test registration workflow. It is not an official education service or admissions portal.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/courses"
                className="btn-primary inline-flex items-center justify-center group"
              >
                Explore Courses
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link to="/register" className="btn-secondary inline-flex items-center justify-center">Try Demo Signup</Link>
            </div>
            
            {/* Stats */}
            <div className="mt-10 flex gap-4 flex-wrap text-blue-700 dark:text-blue-300 font-semibold"><span>React</span><span>Firebase Auth</span><span>Cloud Firestore</span></div>
          </motion.div>
          
          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="/course-images/learning-lab.svg"
                alt="Illustration of a digital learning dashboard and code editor"
                className="w-full rounded-2xl shadow-2xl" width="840" height="560"
              />
              {/* Floating Card */}
              <div className="absolute -bottom-6 right-2 md:-right-4 bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-5 shadow-xl max-w-xs">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                    <div className="text-green-600 dark:text-green-400 font-bold">Demo</div>
                  </div>
                  <div>
                    <div className="font-bold">Portfolio Project</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Fictional sample data</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;