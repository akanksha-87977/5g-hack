'use client'
import { motion } from 'framer-motion'
import { 
  MapPin, Bell, Battery, Zap, Cloud, Shield, 
  Smartphone, BarChart3, Users, Lock, Wifi, Clock 
} from 'lucide-react'

export default function Features() {
  const mainFeatures = [
    {
      icon: MapPin,
      title: 'Real-time Monitoring Dashboard',
      description: 'Comprehensive dashboard displaying live patient locations, movement history, and status updates.',
      benefits: [
        'Live GPS tracking with sub-meter accuracy',
        'Historical movement patterns and analytics',
        'Multi-patient monitoring on single interface',
        'Customizable map views and zoom levels',
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Bell,
      title: 'Geo-fence Violation Alerts',
      description: 'Intelligent alert system that notifies caregivers instantly when patients cross safe zone boundaries.',
      benefits: [
        'Customizable safe zone boundaries',
        'Multiple notification channels (SMS, Email, App)',
        'Escalation protocols for urgent situations',
        'False alarm reduction through smart algorithms',
      ],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Cloud,
      title: 'Cloud-Based Tracking',
      description: 'Secure, scalable cloud infrastructure ensuring reliable data storage and processing.',
      benefits: [
        'Access from anywhere, any device',
        'Automatic data backup and redundancy',
        '99.9% uptime guarantee',
        'Real-time data synchronization',
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Users,
      title: 'Scalable System',
      description: 'Enterprise-grade solution that grows with your needs, from single patients to large facilities.',
      benefits: [
        'Support for unlimited patients',
        'Multi-facility management',
        'Role-based access control',
        'White-label customization available',
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
  ]

  const technicalFeatures = [
    {
      icon: Zap,
      title: 'Ultra-low Latency (5G)',
      description: 'Sub-100ms response time for critical alerts',
    },
    {
      icon: Battery,
      title: 'Energy-Efficient Wearable',
      description: 'Motion-activated GPS for extended battery life',
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'End-to-end encryption and data protection',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'iOS and Android apps for caregivers',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Behavioral patterns and insights',
    },
    {
      icon: Lock,
      title: 'Secure Authentication',
      description: 'Multi-factor authentication and SSO',
    },
    {
      icon: Wifi,
      title: 'Multi-Network Support',
      description: '5G, 4G LTE, and WiFi connectivity',
    },
    {
      icon: Clock,
      title: '24/7 Monitoring',
      description: 'Continuous tracking and support',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Comprehensive Features</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need for complete patient safety in one integrated platform
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className={`${feature.bgColor} p-8 rounded-2xl`}>
                    <div className={`bg-gradient-to-br ${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h2>
                    <p className="text-lg text-gray-700 mb-6">{feature.description}</p>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Key Benefits:</h3>
                  <ul className="space-y-4">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technical Highlights
            </h2>
            <p className="text-lg text-gray-600">
              Powered by cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to enhance patient safety?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join healthcare facilities worldwide using SmartGeoFence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/signup" className="bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                Start Free Trial
              </a>
              <a href="/dashboard" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                View Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}