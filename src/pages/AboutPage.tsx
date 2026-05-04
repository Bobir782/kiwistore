import React from 'react';
import { useStore } from '../context/StoreContext';
import { Users, Target, Award, Heart, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const { setCurrentPage } = useStore();

  const values = [
    { icon: Target, title: 'Our Mission', description: 'To provide high-quality products at affordable prices while delivering exceptional customer service.' },
    { icon: Award, title: 'Quality First', description: 'Every product in our store is carefully selected and tested to meet our high standards.' },
    { icon: Heart, title: 'Customer Care', description: 'Your satisfaction is our priority. We are here to help you every step of the way.' },
    { icon: Users, title: 'Community', description: 'Building a community of happy customers who trust and love our brand.' }
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Michael Chen', role: 'Head of Products', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { name: 'Emily Davis', role: 'Customer Success', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { name: 'James Wilson', role: 'Operations Manager', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            About KiwiStore
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-emerald-100 max-w-2xl mx-auto"
          >
            We are passionate about bringing you the best products at the best prices.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              KiwiStore was founded in 2020 with a simple mission: to make quality products accessible to everyone. 
              What started as a small online store has grown into a trusted destination for thousands of customers worldwide.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe that great products shouldn't come with great price tags. Our team works tirelessly to 
              source the best items directly from manufacturers, passing the savings on to you.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2 text-emerald-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">30-Day Returns</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">24/7 Support</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid grid-cols-2 gap-4"
          >
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold"
                  style={{ background: member.gradient }}
                >
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-gray-800">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-emerald-100 mb-8 max-w-xl mx-auto">
            Join thousands of satisfied customers and discover amazing products today.
          </p>
          <button
            onClick={() => setCurrentPage('home')}
            className="px-8 py-3 bg-white text-emerald-600 rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Browse Products
          </button>
        </div>
      </section>
    </div>
  );
}
